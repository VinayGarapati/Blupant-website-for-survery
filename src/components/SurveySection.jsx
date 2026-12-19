import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Activity,
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  HandHeart,
  Loader2,
  Mail,
  RotateCcw,
  ShieldCheck,
  Stethoscope,
  Users,
} from 'lucide-react'
import { SURVEY_ROLES } from '../data/surveyQuestions.js'
import ScrollZoom from './ScrollZoom.jsx'
import {
  buildMailtoFallback,
  buildSubmissionPayload,
  downloadResponseCsv,
  GOOGLE_SCRIPT_URL,
  SUBMISSION_EMAIL,
  submitSurveyResponse,
} from '../config/submission.js'

const ROLE_ICONS = {
  Users,
  Stethoscope,
  Activity,
  HandHeart,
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

function SurveyField({ field, value, error, onChange }) {
  const inputBase = `w-full rounded-xl border bg-white px-4 py-3 text-sm text-[#0E1116] placeholder-[#8C93A3] transition-all focus:border-[#FF5C00] focus:ring-4 focus:ring-[#FF5C00]/10 ${
    error ? 'border-red-400 bg-red-50/30' : 'border-[#D8DBE2] hover:border-[#B6BCC8]'
  }`

  return (
    <div className="space-y-2">
      <div className="flex items-start justify-between gap-2">
        <label
          htmlFor={`field-${field.id}`}
          className="text-sm font-semibold text-[#0E1116]"
        >
          {field.label}
          {field.required ? (
            <span className="ml-1 text-[#FF5C00]" aria-hidden="true">
              *
            </span>
          ) : (
            <span className="ml-2 text-xs font-normal text-[#7A8294]">Optional</span>
          )}
        </label>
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
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => onChange(field.id, option)}
                className={`flex items-center gap-3 rounded-xl border px-4 py-3 text-left text-sm transition-all ${
                  selected
                    ? 'border-[#FF5C00] bg-[#FFF2EA] font-semibold text-[#0E1116] shadow-[0_6px_18px_-12px_rgba(255,92,0,0.45)]'
                    : 'border-[#E6E7EC] bg-[#FAFAF8] text-[#353C4B] hover:border-[#C5CAD4] hover:bg-white'
                }`}
              >
                <span
                  className={`flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    selected
                      ? 'border-[#FF5C00] bg-[#FF5C00]'
                      : 'border-[#B6BCC8] bg-white'
                  }`}
                >
                  {selected && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                </span>
                <span className="leading-snug">{option}</span>
              </button>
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
              <button
                key={option}
                type="button"
                aria-pressed={selected}
                onClick={toggle}
                className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-left text-xs font-medium transition-all sm:text-sm ${
                  selected
                    ? 'border-[#0E1116] bg-[#0E1116] text-white shadow-sm'
                    : 'border-[#DCE0E7] bg-[#FAFAF8] text-[#353C4B] hover:border-[#FF5C00]/55 hover:bg-[#FFF2EA]/50'
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full ${
                    selected
                      ? 'bg-[#FF5C00] text-white'
                      : 'border border-[#C5CAD4] bg-white text-transparent'
                  }`}
                >
                  <Check className="h-2.5 w-2.5" strokeWidth={3} />
                </span>
                <span>{option}</span>
              </button>
            )
          })}
        </div>
      )}

      {field.type === 'rating' && (
        <div className="space-y-2">
          <div className="flex items-center gap-2 sm:gap-3" role="radiogroup" aria-label={field.label}>
            {[1, 2, 3, 4, 5].map((num) => {
              const selected = Number(value) === num
              return (
                <button
                  key={num}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => onChange(field.id, String(num))}
                  className={`flex h-12 flex-1 items-center justify-center rounded-xl border font-display text-base font-bold transition-all sm:h-13 ${
                    selected
                      ? 'scale-[1.03] border-[#FF5C00] bg-[#FF5C00] text-white shadow-[0_10px_20px_-10px_rgba(255,92,0,0.65)]'
                      : 'border-[#DCE0E7] bg-[#FAFAF8] text-[#0E1116] hover:border-[#FF5C00]/50 hover:bg-[#FFF2EA]'
                  }`}
                >
                  {num}
                </button>
              )
            })}
          </div>
          <div className="flex items-center justify-between text-xs text-[#6B7384]">
            <span>1 · {field.lowLabel}</span>
            <span>5 · {field.highLabel}</span>
          </div>
        </div>
      )}

      {error && (
        <p className="flex items-center gap-1.5 text-xs font-medium text-red-600">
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

  const [stepByRole, setStepByRole] = useState({})
  const [answersByRole, setAnswersByRole] = useState({})
  const [direction, setDirection] = useState(1)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState(null)
  const [completedPayload, setCompletedPayload] = useState(null)
  const [submitMeta, setSubmitMeta] = useState(null)
  const [copiedLink, setCopiedLink] = useState(false)
  const cardTopRef = useRef(null)

  const currentStepIndex = stepByRole[activeRole.id] || 0
  const currentAnswers = answersByRole[activeRole.id] || {}
  const currentStep = activeRole.steps[currentStepIndex]
  const totalSteps = activeRole.steps.length
  const progressPercent = ((currentStepIndex + 1) / totalSteps) * 100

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
      if (!field.required) return
      const val = currentAnswers[field.id]
      if (field.type === 'multiselect') {
        if (!Array.isArray(val) || val.length === 0) {
          stepErrors[field.id] = 'Please select at least one option.'
        }
      } else if (!val || String(val).trim() === '') {
        stepErrors[field.id] = 'This field is required.'
      }
    })
    setErrors(stepErrors)
    return Object.keys(stepErrors).length === 0
  }

  const handleNext = () => {
    if (!validateStep()) return
    setDirection(1)
    setStepByRole((prev) => ({
      ...prev,
      [activeRole.id]: Math.min(currentStepIndex + 1, totalSteps - 1),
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
      const result = await submitSurveyResponse(payload)
      setCompletedPayload(payload)
      setSubmitMeta(result)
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
    setSubmitMeta(null)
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
    try {
      await navigator.clipboard.writeText(`${window.location.origin}${window.location.pathname}#survey`)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 2400)
    } catch {
      // Ignore clipboard permission restrictions
    }
  }

  const isGoogleSheetsMode = Boolean(GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.startsWith('https://'))

  return (
    <section
      id="survey"
      className="relative overflow-hidden border-t border-[#E6E7EC] bg-[#FAFAF8] py-20 sm:py-28"
    >
      {/* Decorative soft orange ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-96 w-[900px] -translate-x-1/2 rounded-full bg-[#FF5C00]/7 blur-3xl"
      />

      <div className="relative mx-auto max-w-5xl px-5 sm:px-8">
        {/* Section Heading */}
        <ScrollZoom fromScale={0.92} toScale={1} fromY={24}>
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF2EA] px-4 py-1 text-xs font-bold tracking-[0.12em] text-[#FF5C00] uppercase">
              Multi-Role Discovery Survey
            </span>
            <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0E1116] sm:text-4xl">
              Help us build BLUPANT around real hospital needs.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#555D6E] sm:text-base">
              Choose the option that best fits you. Responses go directly to our team at{' '}
              <a
                href={`mailto:${SUBMISSION_EMAIL}`}
                className="font-semibold text-[#0E1116] underline decoration-[#FF5C00]/60 underline-offset-4 hover:text-[#FF5C00]"
              >
                {SUBMISSION_EMAIL}
              </a>
              {isGoogleSheetsMode ? ' and into our Google Sheet.' : '.'}
            </p>
          </div>
        </ScrollZoom>

        {/* Role Selector Tabs */}
        <div
          className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4"
          role="tablist"
          aria-label="Select survey role"
        >
          {SURVEY_ROLES.map((role) => {
            const Icon = ROLE_ICONS[role.icon] || Users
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
                  setSubmitMeta(null)
                  onRoleChange(role.id)
                }}
                className={`relative flex flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? 'border-[#0E1116] bg-[#0E1116] text-white shadow-[0_18px_36px_-18px_rgba(14,17,22,0.5)]'
                    : 'border-[#E6E7EC] bg-white text-[#0E1116] hover:border-[#FF5C00]/45 hover:shadow-sm'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeRoleIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute top-3.5 right-3.5 h-2.5 w-2.5 rounded-full bg-[#FF5C00]"
                  />
                )}
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-colors ${
                    active ? 'bg-[#FF5C00] text-white' : 'bg-[#FFF2EA] text-[#FF5C00]'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <p className="mt-3 font-display text-sm font-bold sm:text-base">
                  {role.label}
                </p>
                <p
                  className={`mt-0.5 text-xs ${
                    active ? 'text-white/70' : 'text-[#555D6E]'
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
            className="mt-6 overflow-hidden rounded-3xl border border-[#E6E7EC] bg-white shadow-[0_28px_70px_-34px_rgba(14,17,22,0.22)]"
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
                <div className="relative mx-auto flex h-20 w-20 items-center justify-center">
                  {/* Celebratory radial dots burst */}
                  {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => {
                    const rad = (deg * Math.PI) / 180
                    const dist = idx % 2 === 0 ? 52 : 44
                    return (
                      <motion.span
                        key={deg}
                        aria-hidden="true"
                        initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                        animate={{
                          x: Math.cos(rad) * dist,
                          y: Math.sin(rad) * dist,
                          scale: [0, 1.15, 0],
                          opacity: [0, 1, 0],
                        }}
                        transition={{ duration: 0.9, delay: 0.12 + idx * 0.03, ease: 'easeOut' }}
                        className={`pointer-events-none absolute h-2 w-2 rounded-full ${
                          idx % 2 === 0 ? 'bg-[#FF5C00]' : 'bg-[#0F766E]'
                        }`}
                      />
                    )
                  })}
                  <motion.div
                    initial={{ scale: 0, rotate: -18 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 18, delay: 0.08 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ECFDF5] text-[#0F766E] ring-8 ring-[#ECFDF5]/60"
                  >
                    <CheckCircle2 className="h-9 w-9" />
                  </motion.div>
                </div>

                <h3 className="mt-6 font-display text-2xl font-extrabold text-[#0E1116] sm:text-3xl">
                  Thank you for helping shape BLUPANT!
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-sm leading-relaxed text-[#555D6E] sm:text-base">
                  Your <strong className="text-[#0E1116]">{completedPayload.roleLabel}</strong>{' '}
                  survey response has been submitted. Every insight brings us closer to calmer,
                  more accessible hospital visits.
                </p>

                {submitMeta?.needsActivation && (
                  <div className="mx-auto mt-6 max-w-md rounded-2xl border border-[#FF5C00]/25 bg-[#FFF2EA] p-4 text-left text-xs font-medium text-[#9A3412]">
                    Owner note: FormSubmit sent a one-time activation email to{' '}
                    <strong>{SUBMISSION_EMAIL}</strong>. Click the link inside once to start
                    receiving submissions automatically.
                  </div>
                )}

                <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleCopyShareLink}
                    className="inline-flex items-center gap-2 rounded-full border border-[#D8DBE2] bg-white px-5 py-2.5 text-sm font-semibold text-[#0E1116] transition-colors hover:border-[#FF5C00] hover:text-[#FF5C00]"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="h-4 w-4 text-[#0F766E]" />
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
                    className="inline-flex items-center gap-2 rounded-full bg-[#0E1116] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#FF5C00]"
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
                {/* Card Header & Progress Bar */}
                <div className="border-b border-[#E6E7EC] bg-[#FAFAF8]/70 px-6 py-5 sm:px-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold tracking-wider text-[#FF5C00] uppercase">
                        {activeRole.accent} · {activeRole.duration}
                      </p>
                      <h3 className="mt-1 font-display text-xl font-extrabold text-[#0E1116]">
                        {activeRole.label} Survey
                      </h3>
                    </div>
                    <div className="flex items-center gap-2">
                      {activeRole.steps.map((step, i) => (
                        <span
                          key={step.title}
                          className={`h-2 rounded-full transition-all duration-300 ${
                            i === currentStepIndex
                              ? 'w-7 bg-[#FF5C00]'
                              : i < currentStepIndex
                                ? 'w-2.5 bg-[#0F766E]'
                                : 'w-2.5 bg-[#DCE0E7]'
                          }`}
                          title={step.title}
                        />
                      ))}
                      <span className="ml-2 text-xs font-semibold text-[#555D6E]">
                        Step {currentStepIndex + 1} of {totalSteps}
                      </span>
                    </div>
                  </div>
                  <p className="mt-2 text-sm text-[#555D6E]">{activeRole.tagline}</p>

                  {/* Animated Linear Progress */}
                  <div className="mt-4 h-1.5 w-full overflow-hidden rounded-full bg-[#E6E7EC]">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-[#FF5C00] to-[#FF8A3D]"
                      animate={{ width: `${progressPercent}%` }}
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                </div>

                {/* Animated Step Body */}
                <div className="px-6 py-7 sm:px-8 sm:py-8">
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
                        <h4 className="font-display text-lg font-bold text-[#0E1116]">
                          {currentStep.title}
                        </h4>
                        <p className="mt-1 text-sm text-[#555D6E]">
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

                  {/* Honest Error State with Email & CSV Backup */}
                  {submitError && (
                    <div className="mt-6 rounded-2xl border border-red-200 bg-red-50/80 p-4 text-sm text-red-900">
                      <p className="flex items-center gap-2 font-bold">
                        <AlertCircle className="h-4 w-4 shrink-0 text-red-600" />
                        Could not send automatically right now
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-red-800">
                        {submitError.message} You haven&apos;t lost any answers — send them
                        directly via email or download a CSV copy below.
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <a
                          href={buildMailtoFallback(submitError.payload)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#0E1116] px-4 py-2 text-xs font-semibold text-white hover:bg-[#FF5C00]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Email to {SUBMISSION_EMAIL}
                        </a>
                        <button
                          type="button"
                          onClick={() => downloadResponseCsv(submitError.payload)}
                          className="inline-flex items-center gap-1.5 rounded-full border border-red-300 bg-white px-4 py-2 text-xs font-semibold text-red-900 hover:bg-red-100"
                        >
                          <Download className="h-3.5 w-3.5" />
                          Download CSV Backup
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Action Bar */}
                <div className="flex flex-col-reverse items-center justify-between gap-3 border-t border-[#E6E7EC] bg-[#FAFAF8]/70 px-6 py-4 sm:flex-row sm:px-8">
                  <div className="flex w-full items-center justify-between sm:w-auto sm:justify-start sm:gap-4">
                    {currentStepIndex > 0 ? (
                      <button
                        type="button"
                        onClick={handleBack}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#D8DBE2] bg-white px-5 py-2.5 text-sm font-semibold text-[#0E1116] transition-colors hover:border-[#0E1116]"
                      >
                        <ArrowLeft className="h-4 w-4" />
                        Back
                      </button>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#6B7384]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#0F766E]" />
                        Connected to {SUBMISSION_EMAIL}
                      </span>
                    )}
                  </div>

                  {currentStepIndex < totalSteps - 1 ? (
                    <button
                      type="button"
                      onClick={handleNext}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0E1116] px-7 py-3 text-sm font-bold text-white transition-all hover:bg-[#FF5C00] sm:w-auto"
                    >
                      Continue
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5C00] px-7 py-3 text-sm font-bold text-white shadow-[0_12px_26px_-12px_rgba(255,92,0,0.7)] transition-all hover:bg-[#E04F00] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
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
                    </button>
                  )}
                </div>
              </motion.form>
            )}
          </AnimatePresence>
          </div>
        </ScrollZoom>

        {/* Quiet privacy note */}
        <p className="mt-5 text-center text-xs text-[#6B7384]">
          We respect your privacy. Survey responses are used only to improve BLUPANT&apos;s
          healthcare assistance services and are never sold to third parties.
        </p>
      </div>
    </section>
  )
}
