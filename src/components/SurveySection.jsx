import { useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  HandHeart,
  Loader2,
  RotateCcw,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react'
import { SURVEY_ROLES } from '../data/surveyQuestions.js'
import ScrollZoom from './ScrollZoom.jsx'
import {
  buildSubmissionPayload,
  submitSurveyResponse,
} from '../config/submission.js'

const ROLE_ICONS = {
  Users,
  Stethoscope,
  Activity,
  HandHeart,
}

// Nourish Care role-coded color themes
const ROLE_THEME = {
  customer: {
    hex: '#62C3D6',
    softBg: 'bg-[#EAF8F8]',
    iconBg: 'bg-[#62C3D6] text-white',
    chipActive: 'border-[#1E4F67] bg-[#1E4F67] text-white',
    ringColor: '#62C3D6',
    badgeText: 'text-[#1E4F67]',
  },
  nurse: {
    hex: '#7857FF',
    softBg: 'bg-[#F4F0FF]',
    iconBg: 'bg-[#7857FF] text-white',
    chipActive: 'border-[#7857FF] bg-[#7857FF] text-white',
    ringColor: '#7857FF',
    badgeText: 'text-[#3E4681]',
  },
  physician: {
    hex: '#FA9344',
    softBg: 'bg-[#FFF5EC]',
    iconBg: 'bg-[#FA9344] text-[#172B34]',
    chipActive: 'border-[#FA9344] bg-[#FA9344] text-[#172B34]',
    ringColor: '#FA9344',
    badgeText: 'text-[#9A4E10]',
  },
  assistant: {
    hex: '#6DC278',
    softBg: 'bg-[#EEF9F0]',
    iconBg: 'bg-[#6DC278] text-white',
    chipActive: 'border-[#285E31] bg-[#285E31] text-white',
    ringColor: '#6DC278',
    badgeText: 'text-[#285E31]',
  },
}

const SLIDE_VARIANTS = {
  enter: (direction) => ({
    x: direction > 0 ? 32 : -32,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -32 : 32,
    opacity: 0,
  }),
}

function CompletionRing({ percent, color }) {
  const r = 18
  const circ = 2 * Math.PI * r
  const offset = circ - (percent / 100) * circ
  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
      <svg viewBox="0 0 44 44" className="h-12 w-12 -rotate-90">
        <circle cx="22" cy="22" r={r} fill="none" stroke="#E4EFF3" strokeWidth="4" />
        <motion.circle
          cx="22"
          cy="22"
          r={r}
          fill="none"
          stroke={color || '#7857FF'}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circ}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <span className="absolute font-display text-[11px] font-extrabold text-[#172B34]">
        {percent}%
      </span>
    </div>
  )
}

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

function isValidMobile(val) {
  const digits = String(val ?? '').trim()
  if (!/^[6-9]\d{9}$/.test(digits)) return false
  // Reject repeated digits such as 9999999999 or 8888888888
  if (/^(\d)\1{9}$/.test(digits)) return false
  return true
}

function isValidEmail(val) {
  const trimmed = String(val ?? '').trim()
  if (trimmed === '') return false
  if (trimmed.includes('..')) return false
  return EMAIL_REGEX.test(trimmed)
}

function SurveyField({ field, value, error, onChange }) {
  const inputBase = `w-full rounded-xl border bg-white px-4 py-3 text-base sm:text-sm text-[#172B34] placeholder-[#798A92] transition-all focus:border-[#7857FF] focus:ring-4 focus:ring-[#7857FF]/12 ${
    error ? 'border-[#F76069] bg-[#FFF5F5]' : 'border-[#DAD9D6] hover:border-[#798A92]'
  }`

  const isAnswered = Array.isArray(value)
    ? value.length > 0
    : field.type === 'tel'
      ? isValidMobile(value)
      : field.type === 'email'
        ? isValidEmail(value)
        : Boolean(value && String(value).trim() !== '')

  return (
    <div className="space-y-2">
      <div className="flex items-start justify-between gap-2">
        <label
          htmlFor={`field-${field.id}`}
          className="text-sm font-semibold text-[#172B34]"
        >
          {field.label}
          {field.required ? (
            <span className="ml-1 text-[#FA9344]" aria-hidden="true">
              *
            </span>
          ) : (
            <span className="ml-2 text-xs font-normal text-[#798A92]">Optional</span>
          )}
        </label>
        <AnimatePresence>
          {isAnswered && (
            <motion.span
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.6, opacity: 0 }}
              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#6DC278]/18 px-2 py-0.5 text-[10px] font-bold text-[#285E31]"
            >
              <Check className="h-2.5 w-2.5" strokeWidth={3} />
              Done
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {field.type === 'text' && (
        <input
          id={`field-${field.id}`}
          type="text"
          value={value || ''}
          onChange={(e) => onChange(field.id, e.target.value)}
          placeholder={field.placeholder || ''}
          className={inputBase}
        />
      )}

      {field.type === 'tel' && (
        <div className="space-y-1">
          <input
            id={`field-${field.id}`}
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            maxLength={10}
            pattern="[6-9][0-9]{9}"
            required={field.required}
            value={value || ''}
            onChange={(e) => {
              const digitsOnly = e.target.value.replace(/\D/g, '').slice(0, 10)
              onChange(field.id, digitsOnly)
            }}
            placeholder={field.placeholder || '10-digit mobile number (e.g., 9876543210)'}
            className={inputBase}
          />
          <p className="text-[11px] text-[#798A92]">
            {(value || '').length} / 10 digits
          </p>
        </div>
      )}

      {field.type === 'email' && (
        <input
          id={`field-${field.id}`}
          type="email"
          inputMode="email"
          autoComplete="email"
          required={field.required}
          value={value || ''}
          onChange={(e) => onChange(field.id, e.target.value.trimStart())}
          placeholder={field.placeholder || 'e.g., name@example.com'}
          className={inputBase}
        />
      )}

      {field.type === 'textarea' && (
        <textarea
          id={`field-${field.id}`}
          rows={3}
          value={value || ''}
          onChange={(e) => onChange(field.id, e.target.value)}
          placeholder={field.placeholder || ''}
          className={`${inputBase} resize-y`}
        />
      )}

      {field.type === 'select' && (
        <select
          id={`field-${field.id}`}
          value={value || ''}
          onChange={(e) => onChange(field.id, e.target.value)}
          className={inputBase}
        >
          <option value="">Select an option...</option>
          {field.options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      )}

      {field.type === 'radio' && (
        <div
          role="radiogroup"
          aria-label={field.label}
          className="grid gap-2.5 sm:grid-cols-2"
        >
          {field.options.map((option) => {
            const selected = value === option
            return (
              <motion.button
                key={option}
                type="button"
                role="radio"
                aria-checked={selected}
                whileTap={{ scale: 0.98 }}
                onClick={() => onChange(field.id, option)}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                  selected
                    ? 'border-[#7857FF] bg-[#F4F0FF] font-semibold text-[#172B34] shadow-[0_6px_18px_-12px_rgba(120,87,255,0.45)]'
                    : 'border-[#DAD9D6] bg-[#FBFAF9] text-[#5C6D75] hover:border-[#62C3D6] hover:bg-white hover:text-[#172B34]'
                }`}
              >
                <span
                  className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    selected
                      ? 'border-[#7857FF] bg-[#7857FF]'
                      : 'border-[#798A92] bg-white'
                  }`}
                >
                  {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                </span>
                <span className="leading-snug">{option}</span>
              </motion.button>
            )
          })}
        </div>
      )}

      {field.type === 'multiselect' && (
        <div className="flex flex-wrap gap-2" role="group" aria-label={field.label}>
          {field.options.map((option) => {
            const list = Array.isArray(value) ? value : []
            const selected = list.includes(option)
            const toggle = () => {
              if (selected) {
                onChange(
                  field.id,
                  list.filter((item) => item !== option),
                )
              } else {
                onChange(field.id, [...list, option])
              }
            }
            return (
              <motion.button
                key={option}
                type="button"
                aria-pressed={selected}
                whileTap={{ scale: 0.96 }}
                onClick={toggle}
                className={`inline-flex max-w-full items-center gap-2 rounded-2xl border px-3.5 py-2 text-left text-xs font-medium break-words transition-all sm:rounded-full sm:text-sm ${
                  selected
                    ? 'border-[#172B34] bg-[#172B34] text-white shadow-xs'
                    : 'border-[#DAD9D6] bg-[#FBFAF9] text-[#5C6D75] hover:border-[#62C3D6] hover:bg-[#EAF8F8] hover:text-[#172B34]'
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                    selected
                      ? 'bg-[#6DC278] text-white'
                      : 'border border-[#798A92] bg-white text-transparent'
                  }`}
                >
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
                <span>{option}</span>
              </motion.button>
            )
          })}
        </div>
      )}

      {field.type === 'rating' && (
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 sm:gap-3" role="radiogroup" aria-label={field.label}>
            {[1, 2, 3, 4, 5].map((num) => {
              const selected = Number(value) === num
              return (
                <motion.button
                  key={num}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  whileTap={{ scale: 0.94 }}
                  whileHover={{ y: -2 }}
                  onClick={() => onChange(field.id, String(num))}
                  className={`flex h-11 min-w-0 flex-1 items-center justify-center rounded-xl border font-display text-sm font-bold transition-all sm:h-13 sm:text-base ${
                    selected
                      ? 'scale-[1.04] border-[#FA9344] bg-[#FA9344] text-[#172B34] shadow-[0_10px_20px_-10px_rgba(250,147,68,0.75)]'
                      : 'border-[#DAD9D6] bg-[#FBFAF9] text-[#172B34] hover:border-[#62C3D6] hover:bg-[#EAF8F8]'
                  }`}
                >
                  {num}
                </motion.button>
              )
            })}
          </div>
          <div className="flex items-center justify-between text-xs text-[#5C6D75]">
            <span>1 · {field.lowLabel}</span>
            <span>5 · {field.highLabel}</span>
          </div>
        </div>
      )}

      {error && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-[#C5303A]">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  )
}

export default function SurveySection({ activeRoleId, onRoleChange }) {
  const activeRole =
    SURVEY_ROLES.find((r) => r.id === activeRoleId) || SURVEY_ROLES[0]
  const theme = ROLE_THEME[activeRole.id] || ROLE_THEME.customer

  const [stepByRole, setStepByRole] = useState({})
  const [answersByRole, setAnswersByRole] = useState({})
  const [direction, setDirection] = useState(1)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const [completedPayload, setCompletedPayload] = useState(null)
  const [copiedLink, setCopiedLink] = useState(false)
  const cardTopRef = useRef(null)

  const currentStepIndex = stepByRole[activeRole.id] || 0
  const currentAnswers = answersByRole[activeRole.id] || {}
  const currentStep = activeRole.steps[currentStepIndex]
  const totalSteps = activeRole.steps.length

  const completionPercent = useMemo(() => {
    const allFields = activeRole.steps.flatMap((s) => s.fields)
    if (allFields.length === 0) return 0
    const answered = allFields.filter((f) => {
      const val = currentAnswers[f.id]
      return Array.isArray(val) ? val.length > 0 : Boolean(val && String(val).trim() !== '')
    }).length
    return Math.round((answered / allFields.length) * 100)
  }, [activeRole.steps, currentAnswers])

  useEffect(() => {
    setErrors({})
    setSubmitError(null)
  }, [activeRoleId])

  const scrollCardTop = () => {
    if (cardTopRef.current) {
      cardTopRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
    }
  }

  const handleFieldChange = (fieldId, value) => {
    setAnswersByRole((prev) => ({
      ...prev,
      [activeRole.id]: {
        ...(prev[activeRole.id] || {}),
        [fieldId]: value,
      },
    }))
    setErrors((prev) => {
      if (!prev[fieldId]) return prev
      const next = { ...prev }
      delete next[fieldId]
      return next
    })
  }

  const validateStep = () => {
    const stepErrors = {}
    currentStep.fields.forEach((field) => {
      const val = currentAnswers[field.id]
      if (field.type === 'multiselect') {
        if (field.required && (!Array.isArray(val) || val.length === 0)) {
          stepErrors[field.id] = 'Please select at least one option.'
        }
        return
      }

      const trimmed = val ? String(val).trim() : ''
      if (field.required && trimmed === '') {
        stepErrors[field.id] = 'This field is required.'
        return
      }

      if (field.type === 'tel' && trimmed !== '') {
        if (trimmed.length !== 10) {
          stepErrors[field.id] = 'Mobile number must be exactly 10 digits.'
        } else if (!isValidMobile(trimmed)) {
          stepErrors[field.id] = 'Please enter a valid 10-digit mobile number.'
        }
      }

      if (field.type === 'email' && trimmed !== '') {
        if (!isValidEmail(trimmed)) {
          stepErrors[field.id] = 'Please enter a valid email address (e.g., name@example.com).'
        }
      }
    })
    setErrors(stepErrors)
    return Object.keys(stepErrors).length === 0
  }

  const handleNext = () => {
    if (!validateStep()) return
    const nextIdx = Math.min(currentStepIndex + 1, totalSteps - 1)
    setDirection(1)
    setStepByRole((prev) => ({
      ...prev,
      [activeRole.id]: nextIdx,
    }))
    scrollCardTop()
  }

  const handleBack = () => {
    setDirection(-1)
    setErrors({})
    setSubmitError(null)
    setStepByRole((prev) => ({
      ...prev,
      [activeRole.id]: Math.max(currentStepIndex - 1, 0),
    }))
    scrollCardTop()
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateStep()) return

    setSubmitting(true)
    setSubmitError(null)

    const payload = buildSubmissionPayload({
      role: activeRole,
      answers: currentAnswers,
      questions: activeRole.steps,
    })

    try {
      await submitSurveyResponse(payload)
      setCompletedPayload(payload)
      scrollCardTop()
    } catch (err) {
      setSubmitError({
        message:
          err?.message ||
          `We couldn't reach the submission service right now. Your answers are safely kept below.`,
        payload,
      })
    } finally {
      setSubmitting(false)
    }
  }

  const handleReset = (newRoleId) => {
    setCompletedPayload(null)
    setSubmitError(null)
    setErrors({})
    setStepByRole((prev) => ({
      ...prev,
      [activeRole.id]: 0,
    }))
    setAnswersByRole((prev) => ({
      ...prev,
      [activeRole.id]: {},
    }))
    if (newRoleId && newRoleId !== activeRole.id) {
      onRoleChange(newRoleId)
    }
  }

  const handleCopyShareLink = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#survey`
    try {
      await navigator.clipboard.writeText(shareUrl)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2400)
    } catch {
      try {
        const temp = document.createElement('textarea')
        temp.value = shareUrl
        temp.setAttribute('readonly', '')
        temp.style.position = 'fixed'
        temp.style.opacity = '0'
        document.body.appendChild(temp)
        temp.select()
        document.execCommand('copy')
        document.body.removeChild(temp)
        setCopiedLink(true)
        setTimeout(() => setCopiedLink(false), 2400)
      } catch {
        // Clipboard unavailable in this browser context
      }
    }
  }

  const burstColors = ['#66CCCC', '#7857FF', '#FA9344', '#6DC278']

  return (
    <section
      id="survey"
      className="relative overflow-hidden border-t border-[#E4EFF3] bg-gradient-to-b from-[#EAF8F8] via-[#FBFAF9] to-white py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[900px] -translate-x-1/2 rounded-full bg-[#66CCCC]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        {/* Section Heading */}
        <ScrollZoom fromScale={0.92} toScale={1} fromY={24}>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#DAD9D6] bg-white px-4 py-1 text-xs font-bold tracking-[0.12em] text-[#172B34] uppercase">
              Multi-Role Discovery Survey
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#172B34] sm:text-4xl">
              Help us build BLUPANT around real hospital needs.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5C6D75] sm:text-base">
              Choose the role that best fits you and complete the quick 3-step survey.
              Every response helps shape BLUPANT&apos;s hospital assistance services.
            </p>
          </div>
        </ScrollZoom>

        {/* Nourish Care Role-Coded Selector Tabs */}
        <div
          className="mt-10 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 lg:grid-cols-4"
          role="tablist"
          aria-label="Select survey role"
        >
          {SURVEY_ROLES.map((role) => {
            const Icon = ROLE_ICONS[role.icon] || Users
            const roleTheme = ROLE_THEME[role.id] || ROLE_THEME.customer
            const active = role.id === activeRole.id && !completedPayload

            return (
              <motion.button
                key={role.id}
                type="button"
                role="tab"
                aria-selected={active}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setCompletedPayload(null)
                  onRoleChange(role.id)
                }}
                className={`relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-[#172B34] bg-[#172B34] text-white shadow-[0_18px_36px_-18px_rgba(23,43,52,0.55)]'
                    : 'border-[#DAD9D6] bg-white text-[#172B34] hover:border-[#62C3D6] hover:bg-[#EAF8F8]/55'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeRoleIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    style={{ backgroundColor: roleTheme.hex }}
                    className="absolute top-3.5 right-3.5 h-2.5 w-2.5 rounded-full"
                  />
                )}
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${roleTheme.iconBg}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 font-display text-sm font-bold sm:text-base">
                  {role.label}
                </p>
                <p
                  className={`mt-0.5 text-xs ${
                    active ? 'text-[#E4EFF3]' : 'text-[#5C6D75]'
                  }`}
                >
                  {role.shortLabel}
                </p>
              </motion.button>
            )
          })}
        </div>

        {/* Survey Main Card */}
        <ScrollZoom fromScale={0.93} toScale={1} fromY={30} fromOpacity={0.85}>
          <div
            ref={cardTopRef}
            className="quest-card mt-6 overflow-hidden rounded-3xl border border-[#DAD9D6] bg-white"
          >
            <AnimatePresence mode="wait">
              {completedPayload ? (
                <motion.div
                  key="completed"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35 }}
                  className="p-8 text-center sm:p-12"
                >
                  <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                    {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
                      const rad = (deg * Math.PI) / 180
                      const dist = idx % 2 === 0 ? 58 : 48
                      return (
                        <motion.span
                          key={deg}
                          aria-hidden="true"
                          initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                          animate={{
                            x: Math.cos(rad) * dist,
                            y: Math.sin(rad) * dist,
                            scale: [0, 1.25, 0],
                            opacity: [0, 1, 0],
                          }}
                          transition={{ duration: 1, delay: 0.1 + idx * 0.03, ease: 'easeOut' }}
                          style={{ backgroundColor: burstColors[idx % burstColors.length] }}
                          className="pointer-events-none absolute h-2.5 w-2.5 rounded-full"
                        />
                      )
                    })}
                    <motion.div
                      initial={{ scale: 0, rotate: -18 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.08 }}
                      className="flex h-18 w-18 items-center justify-center rounded-full bg-[#6DC278] text-white ring-8 ring-[#EEF9F0]"
                    >
                      <CheckCircle2 className="h-9 w-9" />
                    </motion.div>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-extrabold text-[#172B34] sm:text-3xl">
                    Thank you for helping shape BLUPANT!
                  </h3>
                  <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#5C6D75] sm:text-base">
                    Your <strong className="text-[#172B34]">{completedPayload.roleLabel}</strong>{' '}
                    survey response has been submitted. Every insight brings us closer to calmer,
                    more accessible hospital visits.
                  </p>

                  <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleCopyShareLink}
                      className="inline-flex items-center gap-2 rounded-full border border-[#DAD9D6] bg-white px-5 py-2.5 text-sm font-semibold text-[#172B34] transition-colors hover:border-[#62C3D6]"
                    >
                      {copiedLink ? (
                        <>
                          <Check className="h-4 w-4 text-[#6DC278]" />
                          Link Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          Share Survey Link
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleReset()}
                      className="inline-flex items-center gap-2 rounded-full bg-[#172B34] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FA9344] hover:text-[#172B34]"
                    >
                      <RotateCcw className="h-4 w-4" />
                      Submit Another Response
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.form
                  key={`form-${activeRole.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  onSubmit={handleSubmit}
                  noValidate
                >
                  {/* Role-tinted Card Header with Live Completion Ring & XP */}
                  <div className={`border-b border-[#E4EFF3] ${theme.softBg} px-5 py-5 sm:px-8`}>
                    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                      <div className="flex items-center gap-3.5">
                        <CompletionRing percent={completionPercent} color={theme.ringColor} />
                        <div>
                          <p className={`text-xs font-bold tracking-wider uppercase ${theme.badgeText}`}>
                            {activeRole.accent} · {activeRole.duration}
                          </p>
                          <h3 className="mt-0.5 font-display text-xl font-extrabold text-[#172B34]">
                            {activeRole.label} Survey
                          </h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        {activeRole.steps.map((step, i) => (
                          <span
                            key={step.title}
                            style={i === currentStepIndex ? { backgroundColor: theme.hex } : undefined}
                            className={`h-2 rounded-full transition-all duration-300 ${
                              i === currentStepIndex
                                ? 'w-7'
                                : i < currentStepIndex
                                  ? 'w-2.5 bg-[#6DC278]'
                                  : 'w-2.5 bg-[#DAD9D6]'
                            }`}
                            title={step.title}
                          />
                        ))}
                        <span className="ml-1.5 text-xs font-semibold text-[#5C6D75]">
                          Step {currentStepIndex + 1} of {totalSteps}
                        </span>
                      </div>
                    </div>

                    <p className="mt-2.5 text-sm text-[#5C6D75]">{activeRole.tagline}</p>

                    {/* Nourish Care Shimmering Rainbow Progress Rail */}
                    <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white ring-1 ring-[#DAD9D6]/60">
                      <motion.div
                        className="xp-bar-fill h-full rounded-full"
                        animate={{ width: `${Math.max(12, completionPercent)}%` }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      />
                    </div>
                  </div>

                  {/* Animated Step Body */}
                  <div className="px-5 py-6 sm:px-8 sm:py-8">
                    <AnimatePresence mode="wait" custom={direction}>
                      <motion.div
                        key={`${activeRole.id}-step-${currentStepIndex}`}
                        custom={direction}
                        variants={SLIDE_VARIANTS}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="mb-6">
                          <h4 className="font-display text-lg font-bold text-[#172B34]">
                            {currentStep.title}
                          </h4>
                          <p className="mt-1 text-sm text-[#5C6D75]">
                            {currentStep.description}
                          </p>
                        </div>

                        <div className="space-y-6">
                          {currentStep.fields.map((field) => (
                            <SurveyField
                              key={field.id}
                              field={field}
                              value={currentAnswers[field.id]}
                              error={errors[field.id]}
                              onChange={handleFieldChange}
                            />
                          ))}
                        </div>
                      </motion.div>
                    </AnimatePresence>

                  {submitError && (
                      <div className="mt-6 rounded-2xl border border-[#F76069]/40 bg-[#FFF5F5] p-4 text-sm text-[#172B34]">
                        <p className="flex items-center gap-2 font-bold text-[#C5303A]">
                          <AlertCircle className="h-4 w-4 shrink-0" />
                          Could not submit your response right now
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[#5C6D75]">
                          {submitError.message} Your answers are still here — please check
                          your internet connection and try again.
                        </p>
                        <div className="mt-3">
                          <button
                            type="submit"
                            disabled={submitting}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#172B34] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FA9344] hover:text-[#172B34] disabled:opacity-60"
                          >
                            <RotateCcw className="h-3.5 w-3.5" />
                            Try Again
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Footer Action Bar */}
                  <div className="flex flex-col-reverse items-stretch justify-between gap-3 border-t border-[#E4EFF3] bg-[#FBFAF9] px-5 py-4 sm:flex-row sm:items-center sm:px-8">
                    <div className="flex w-full items-center justify-center sm:w-auto sm:justify-start sm:gap-4">
                      {currentStepIndex > 0 ? (
                        <button
                          type="button"
                          onClick={handleBack}
                          className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-[#DAD9D6] bg-white px-5 py-2.5 text-sm font-semibold text-[#172B34] transition-colors hover:border-[#172B34] sm:w-auto"
                        >
                          <ArrowLeft className="h-4 w-4" />
                          Back
                        </button>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-xs text-[#5C6D75]">
                          <ShieldCheck className="h-3.5 w-3.5 text-[#6DC278]" />
                          Private &amp; secure survey response
                        </span>
                      )}
                    </div>

                    {currentStepIndex < totalSteps - 1 ? (
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        onClick={handleNext}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#172B34] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[#7857FF] sm:w-auto"
                      >
                        Continue
                        <ArrowRight className="h-4 w-4" />
                      </motion.button>
                    ) : (
                      <motion.button
                        type="submit"
                        disabled={submitting}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FA9344] px-7 py-3 text-sm font-bold text-[#172B34] shadow-[0_12px_26px_-12px_rgba(250,147,68,0.75)] transition-colors hover:bg-[#6DC278] hover:text-white disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
                      >
                        {submitting ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" />
                            Submitting...
                          </>
                        ) : (
                          <>
                            Submit Survey
                            <Check className="h-4 w-4" />
                          </>
                        )}
                      </motion.button>
                    )}
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </ScrollZoom>

        <p className="mt-5 text-center text-xs text-[#5C6D75]">
          We respect your privacy. Survey responses are used only to improve BLUPANT&apos;s
          healthcare assistance services and are never sold to third parties.
        </p>
      </div>
    </section>
  )
}
