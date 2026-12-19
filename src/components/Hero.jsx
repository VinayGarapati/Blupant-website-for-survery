import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Users,
} from 'lucide-react'
import { HERO_VISIT_TIMELINE } from '../data/siteContent.js'

const QUICK_ROLES = [
  { id: 'customer', label: 'Customer', dot: 'bg-[#62C3D6]' },
  { id: 'nurse', label: 'Nurse', dot: 'bg-[#7857FF]' },
  { id: 'physician', label: 'Physician', dot: 'bg-[#FA9344]' },
  { id: 'assistant', label: 'Personal Assistant', dot: 'bg-[#6DC278]' },
]

export default function Hero({ onSelectRoleAndScroll }) {
  const [activeStep, setActiveStep] = useState(2)
  const heroRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 28,
    mass: 0.35,
  })

  const copyScale = useTransform(smoothScroll, [0, 1], [1, 0.91])
  const copyY = useTransform(smoothScroll, [0, 1], [0, 42])
  const copyOpacity = useTransform(smoothScroll, [0, 0.85], [1, 0.32])
  const cardScale = useTransform(smoothScroll, [0, 1], [1, 1.07])
  const cardY = useTransform(smoothScroll, [0, 1], [0, -34])
  const dotGridScale = useTransform(smoothScroll, [0, 1], [1, 1.24])

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % HERO_VISIT_TIMELINE.length)
    }, 3400)
    return () => clearInterval(timer)
  }, [])

  return (
    <section
      ref={heroRef}
      id="top"
      className="hero-mesh relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24"
    >
      <motion.div
        style={{ scale: dotGridScale, willChange: 'transform' }}
        className="dot-grid pointer-events-none absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_78%)]"
      />

      {/* Nourish Care soft drifting ambient orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 26, -12, 0], y: [0, -18, 14, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-[8%] h-80 w-80 rounded-full bg-[#66CCCC]/22 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -20, 16, 0], y: [0, 20, -12, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-0 left-[4%] h-72 w-72 rounded-full bg-[#7857FF]/12 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 14, -10, 0], y: [0, -12, 10, 0] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-[45%] left-[42%] h-64 w-64 rounded-full bg-[#FA9344]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy Column */}
        <motion.div
          style={{ scale: copyScale, y: copyY, opacity: copyOpacity, willChange: 'transform, opacity' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="origin-left lg:col-span-7"
        >
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#DAD9D6] bg-white px-4 py-1.5 shadow-xs">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#6DC278] opacity-70" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#6DC278]" />
            </span>
            <span className="text-xs font-bold tracking-[0.14em] text-[#172B34] uppercase">
              Early Research Survey · Never Go It Alone
            </span>
          </div>

          <h1 className="font-display text-[2rem] leading-[1.12] font-extrabold tracking-tight text-[#172B34] sm:text-5xl lg:text-[3.65rem] lg:leading-[1.08]">
            Making hospital visits{' '}
            <span className="relative inline-block text-[#7857FF]">
              easier, calmer
              <svg
                aria-hidden="true"
                viewBox="0 0 280 12"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-[#FA9344]"
                fill="none"
              >
                <motion.path
                  d="M2 9.5C72 3.2 204 2.8 278 8.5"
                  stroke="currentColor"
                  strokeWidth="4"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.95, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
                />
              </svg>
            </span>{' '}
            &amp; stress-free.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#5C6D75] sm:text-lg">
            <strong className="font-semibold text-[#172B34]">BLUPANT</strong> connects
            patients and families with verified, trained personal assistants for
            appointments, companions, wheelchairs, transport, reports, and medicine
            pickup — keeping loved ones informed every step of the way.
          </p>

          {/* Primary CTAs */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onSelectRoleAndScroll('customer')}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FA9344] px-7 py-3.5 text-sm font-bold text-[#172B34] shadow-[0_14px_30px_-12px_rgba(250,147,68,0.65)] transition-colors hover:bg-[#172B34] hover:text-white"
            >
              Start the 2-Min Survey
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center rounded-full border border-[#DAD9D6] bg-white px-7 py-3.5 text-sm font-semibold text-[#172B34] transition-colors hover:border-[#62C3D6] hover:bg-[#EAF8F8]"
            >
              Explore Our 7 Services
            </motion.a>
          </div>

          {/* Direct Role Jump Pills with Nourish Care color-coded dots */}
          <div className="mt-8">
            <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#5C6D75] uppercase">
              Jump directly to your role survey:
            </p>
            <div className="flex flex-wrap gap-2">
              {QUICK_ROLES.map((role, idx) => (
                <motion.button
                  key={role.id}
                  type="button"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: 0.32 + idx * 0.06 }}
                  whileHover={{ y: -2, scale: 1.03 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => onSelectRoleAndScroll(role.id)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DAD9D6] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#172B34] transition-colors hover:border-[#172B34] hover:bg-[#EAF8F8]"
                >
                  <span className={`h-2 w-2 rounded-full ${role.dot}`} />
                  {role.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Compact Trust Strip */}
          <div className="mt-9 grid max-w-xl grid-cols-1 gap-3 border-t border-[#DAD9D6] pt-6 sm:grid-cols-3 sm:gap-4">
            <div className="flex items-start gap-2.5">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#62C3D6]" />
              <div>
                <p className="font-display text-sm font-bold text-[#172B34]">4 Surveys</p>
                <p className="text-xs text-[#5C6D75]">Role-tailored</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#7857FF]" />
              <div>
                <p className="font-display text-sm font-bold text-[#172B34]">~2 Minutes</p>
                <p className="text-xs text-[#5C6D75]">Quick &amp; guided</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#6DC278]" />
              <div>
                <p className="font-display text-sm font-bold text-[#172B34]">Private</p>
                <p className="text-xs text-[#5C6D75]">Direct to team</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Interactive Live-Visit Preview Column */}
        <motion.div
          style={{ scale: cardScale, y: cardY, willChange: 'transform' }}
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative origin-center lg:col-span-5"
        >
          {/* Floating Blü emblem badge */}
          <div className="animate-gentle-float absolute -top-6 -right-3 z-20 hidden h-20 w-20 items-center justify-center rounded-full border border-[#DAD9D6] bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(23,43,52,0.22)] sm:flex">
            <img
              src="/images/blu-mark-badge.png"
              alt="Blü mark"
              className="h-full w-full rounded-full object-contain"
            />
          </div>

          <div className="quest-card relative rounded-3xl border border-[#DAD9D6] bg-white p-5 sm:p-6">
            {/* Preview Card Header */}
            <div className="flex items-center justify-between border-b border-[#E4EFF3] pb-4">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 overflow-hidden rounded-2xl border border-[#E4EFF3] bg-[#EAF8F8] p-1">
                  <img
                    src="/images/blu-mark-badge.png"
                    alt="BlüPant Assistant"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#172B34]">
                    Live Visit Companion
                  </p>
                  <p className="text-xs text-[#5C6D75]">
                    Preview · Family updates ON
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#6DC278]/18 px-2.5 py-1 text-[11px] font-bold text-[#172B34]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#3B8B46]" />
                Assisted
              </span>
            </div>

            {/* Animated Timeline */}
            <div className="mt-5 space-y-2.5">
              {HERO_VISIT_TIMELINE.map((item, idx) => {
                const isDone = idx < activeStep
                const isCurrent = idx === activeStep

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`relative w-full overflow-hidden rounded-2xl border p-3.5 text-left transition-colors duration-300 ${
                      isCurrent
                        ? 'border-[#62C3D6]/60 shadow-xs'
                        : isDone
                          ? 'border-[#E4EFF3] bg-[#FBFAF9]'
                          : 'border-transparent bg-white hover:border-[#E4EFF3]'
                    }`}
                  >
                    {isCurrent && (
                      <motion.span
                        layoutId="heroTimelineHighlight"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="pointer-events-none absolute inset-0 rounded-2xl bg-[#EAF8F8]"
                      />
                    )}
                    <div className="relative z-10 flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isDone
                            ? 'bg-[#6DC278] text-white'
                            : isCurrent
                              ? 'bg-[#7857FF] text-white'
                              : 'border border-[#DAD9D6] bg-white text-transparent'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                          <p className="font-display text-sm font-bold text-[#172B34]">
                            {item.title}
                          </p>
                          <span className="shrink-0 text-[11px] font-semibold text-[#5C6D75]">
                            {item.time}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#5C6D75]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Bottom Summary Pill */}
            <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl bg-[#172B34] px-4 py-3.5 text-white sm:flex-row sm:items-center">
              <div>
                <p className="text-[11px] font-medium text-[#A5E0DE]">
                  Non-clinical hospital support
                </p>
                <p className="font-display text-xs font-bold text-white sm:text-sm">
                  Shaping BLUPANT with your feedback
                </p>
              </div>
              <motion.button
                type="button"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onSelectRoleAndScroll('customer')}
                className="shrink-0 rounded-full bg-[#FA9344] px-3.5 py-1.5 text-xs font-bold text-[#172B34] transition-colors hover:bg-[#66CCCC]"
              >
                Give Input
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
