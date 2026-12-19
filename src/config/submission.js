/**
 * BLUPANT Survey Submission Configuration
 * ---------------------------------------
 * Saves survey responses ONLY to Google Sheets via Google Apps Script.
 * No email notifications are sent.
 */

export const SUBMISSION_EMAIL = 'hr.blupant@gmail.com'

export const SOCIAL_LINKS = {
  instagram: 'https://www.instagram.com/blupant_private_limited?evlk=MXJzemV0OWQ3bnkycw==',
  linktree: 'https://linktr.ee/hr.blupant',
}

export const DEFAULT_GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbz3EeNzX5rRdE6bYMqIevVc5oZdXDwPx9c-M8EPbqyrjce-Yue1jF0LN69aF-2NFy1X/exec'

export const GOOGLE_SCRIPT_URL =
  import.meta.env.VITE_GOOGLE_SCRIPT_URL || DEFAULT_GOOGLE_SCRIPT_URL

/**
 * Formats answers into a clean flat key-value object suitable for Google Sheets columns.
 */
export function buildSubmissionPayload({ role, answers, questions }) {
  const submittedAt = new Date().toISOString()
  const formattedFields = {}

  questions.forEach((step) => {
    step.fields.forEach((field) => {
      const raw = answers[field.id]
      if (raw === undefined || raw === null || raw === '') return
      if (Array.isArray(raw)) {
        if (raw.length > 0) {
          formattedFields[field.sheetColumn || field.label] = raw.join(', ')
        }
      } else {
        formattedFields[field.sheetColumn || field.label] = String(raw).trim()
      }
    })
  })

  return {
    submittedAt,
    submittedAtReadable: new Date(submittedAt).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    }),
    roleId: role.id,
    roleLabel: role.label,
    sheetTab: role.sheetTab,
    sendEmail: false,
    fields: formattedFields,
    rawAnswers: answers,
  }
}

/**
 * Submits the survey response directly to Google Sheets (no emails sent).
 */
export async function submitSurveyResponse(payload) {
  if (!GOOGLE_SCRIPT_URL || !GOOGLE_SCRIPT_URL.startsWith('https://')) {
    throw new Error('Google Sheets endpoint is not configured.')
  }

  // Save a personal copy in localStorage so respondent never loses their entry
  try {
    const existing = JSON.parse(localStorage.getItem('blupant_survey_history') || '[]')
    existing.unshift({
      id: `bp-${Date.now()}`,
      submittedAt: payload.submittedAt,
      roleId: payload.roleId,
      roleLabel: payload.roleLabel,
      fields: payload.fields,
    })
    localStorage.setItem('blupant_survey_history', JSON.stringify(existing.slice(0, 20)))
  } catch {
    // Ignore storage quota errors
  }

  // text/plain POST avoids CORS preflight issues with Google Apps Script Web Apps
  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`Submission service returned status ${response.status}.`)
  }

  let data = null
  try {
    data = await response.json()
  } catch {
    data = { status: 'ok' }
  }

  if (data && data.status === 'error') {
    throw new Error(data.message || 'Could not save response to Google Sheets.')
  }

  return {
    ok: true,
    channel: 'google_sheets',
    message: 'Response saved successfully.',
  }
}

/**
 * Generates a pre-filled mailto link strictly as a manual error-recovery backup.
 */
export function buildMailtoFallback(payload) {
  const subject = encodeURIComponent(`[BlüPant Survey] ${payload.roleLabel} Feedback`)
  const lines = [
    `BlüPant Survey Response`,
    `Role: ${payload.roleLabel}`,
    `Submitted: ${payload.submittedAtReadable}`,
    `--------------------------------`,
    ...Object.entries(payload.fields).map(([k, v]) => `${k}: ${v}`),
  ]
  const body = encodeURIComponent(lines.join('\n'))
  return `mailto:${SUBMISSION_EMAIL}?subject=${subject}&body=${body}`
}

/**
 * Triggers a CSV file download of a single response strictly as a backup if submission fails.
 */
export function downloadResponseCsv(payload) {
  const headers = ['Submitted At', 'Role', ...Object.keys(payload.fields)]
  const values = [payload.submittedAtReadable, payload.roleLabel, ...Object.values(payload.fields)]

  const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`
  const csv = [headers.map(escapeCsv).join(','), values.map(escapeCsv).join(',')].join('\n')

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `blupant-${payload.roleId}-survey-${Date.now()}.csv`
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
  URL.revokeObjectURL(url)
}
