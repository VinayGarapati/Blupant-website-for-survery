/**
 * BLUPANT Survey Submission Configuration
 * ---------------------------------------
 * Zero-backend setup connected to hr.blupant@gmail.com.
 *
 * RECOMMENDED (Google Sheets + Email Alerts):
 *   1. Open Google Sheets while signed in as hr.blupant@gmail.com
 *   2. Paste google-apps-script/Code.gs into Extensions -> Apps Script
 *   3. Deploy as Web App (Execute as: Me, Who has access: Anyone)
 *   4. Paste the Web App URL below (or set VITE_GOOGLE_SCRIPT_URL in .env)
 *
 *   Every submission will automatically:
 *     - Append a structured row to a role-specific tab (Customers / Nurses / Physicians / Personal Assistants)
 *     - Append a row to the master "All Responses" tab
 *     - Send an instant formatted email summary to hr.blupant@gmail.com
 *
 * BUILT-IN DIRECT EMAIL FALLBACK (FormSubmit.co):
 *   If GOOGLE_SCRIPT_URL is empty, the form submits directly via FormSubmit.co
 *   to hr.blupant@gmail.com (after a single one-time email activation click).
 *   For full Google Sheets storage, always deploy the Apps Script URL above.
 */

export const SUBMISSION_EMAIL = 'hr.blupant@gmail.com'

export const DEFAULT_GOOGLE_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbz3EeNzX5rRdE6bYMqIevVc5oZdXDwPx9c-M8EPbqyrjce-Yue1jF0LN69aF-2NFy1X/exec'

export const GOOGLE_SCRIPT_URL =
  import.meta.env.VITE_GOOGLE_SCRIPT_URL || DEFAULT_GOOGLE_SCRIPT_URL

export const FORMSUBMIT_AJAX_URL = `https://formsubmit.co/ajax/${SUBMISSION_EMAIL}`

/**
 * Formats answers into a clean flat key-value object suitable for
 * Google Sheets columns and email notifications.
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
        formattedFields[field.sheetColumn || field.label] = String(raw)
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
    recipientEmail: SUBMISSION_EMAIL,
    fields: formattedFields,
    rawAnswers: answers,
  }
}

/**
 * Submits the survey response using:
 *   1) Google Apps Script Web App (if configured) -> Google Sheets + Email
 *   2) FormSubmit AJAX endpoint -> Direct Email to hr.blupant@gmail.com
 */
export async function submitSurveyResponse(payload) {
  const hasGoogleScript = Boolean(GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.startsWith('https://'))

  // Save a personal copy in localStorage regardless so respondent never loses their entry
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

  if (hasGoogleScript) {
    // Google Apps Script Web Apps accept text/plain POSTs cleanly without triggering CORS preflight issues.
    const response = await fetch(GOOGLE_SCRIPT_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify(payload),
    })

    if (!response.ok) {
      throw new Error(`Google Sheets endpoint returned status ${response.status}.`)
    }

    let data = null
    try {
      data = await response.json()
    } catch {
      // Apps Script redirects sometimes return empty/opaque body when successful
      data = { status: 'ok' }
    }

    if (data && data.status === 'error') {
      throw new Error(data.message || 'Could not save response to Google Sheets.')
    }

    return {
      ok: true,
      channel: 'google_sheets',
      message: `Saved directly to Google Sheets and notified ${SUBMISSION_EMAIL}.`,
    }
  }

  // Fallback: FormSubmit AJAX directly to hr.blupant@gmail.com
  const formData = new FormData()
  formData.append('_subject', `[BlüPant Survey] New ${payload.roleLabel} Response`)
  formData.append('_template', 'table')
  formData.append('_captcha', 'false')
  formData.append('Role', payload.roleLabel)
  formData.append('Submitted At', payload.submittedAtReadable)

  Object.entries(payload.fields).forEach(([key, value]) => {
    formData.append(key, value)
  })

  const response = await fetch(FORMSUBMIT_AJAX_URL, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
    },
    body: formData,
  })

  const result = await response.json().catch(() => null)

  if (!response.ok || (result && result.success === 'false')) {
    const serverMsg = result?.message || `Email service returned status ${response.status}.`
    throw new Error(serverMsg)
  }

  return {
    ok: true,
    channel: 'email_formsubmit',
    needsActivation:
      typeof result?.message === 'string' &&
      result.message.toLowerCase().includes('activation'),
    message:
      result?.message ||
      `Sent directly to ${SUBMISSION_EMAIL}.`,
  }
}

/**
 * Generates a pre-filled mailto link as a manual zero-failure backup.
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
 * Triggers a CSV file download of a single response (for respondent receipt or manual import into Google Sheets).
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
