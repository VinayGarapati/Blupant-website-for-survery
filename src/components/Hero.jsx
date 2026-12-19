import { useEffect, useRef, useState } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react'
import { HERO_VISIT_TIMELINE } from '../data/siteContent.js'

const QUICK_ROLES = [
  { id: 'customer', label: 'Customer' },
  { id: 'nurse', label: 'Nurse' },
  { id: 'physician', label: 'Physician' },
  { id: 'assistant', label: 'Personal Assistant' },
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
  // Multi-layer Z-axis depth as the reader scrolls away from the hero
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
      {/* Subtle architectural dot backdrop that zooms softly on scroll */}
      <motion.div
        style={{ scale: dotGridScale, willChange: 'transform' }}
        className="dot-grid pointer-events-none absolute inset-0 opacity-45 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />

      {/* Drifting soft ambient brand orbs */}
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 26, -12, 0], y: [0, -18, 14, 0], scale: [1, 1.08, 0.96, 1] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 right-[8%] h-80 w-80 rounded-full bg-[#FF5C00]/12 blur-3xl"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, -20, 16, 0], y: [0, 20, -12, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-0 left-[4%] h-72 w-72 rounded-full bg-[#0E1116]/6 blur-3xl"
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
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#FF5C00]/20 bg-white px-4 py-1.5 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF5C00] opacity-65" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#FF5C00]" />
            </span>
            <span className="text-xs font-bold tracking-[0.14em] text-[#0E1116] uppercase">
              Early Research Survey · Never Go It Alone
            </span>
          </div>

          <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#0E1116] sm:text-5xl lg:text-[3.65rem] lg:leading-[1.08]">
            Making hospital visits{' '}
            <span className="relative inline-block text-[#FF5C00]">
              easier, calmer
              <svg
                aria-hidden="true"
                viewBox="0 0 280 12"
                className="absolute -bottom-1 left-0 h-2.5 w-full text-[#FF5C00]/45"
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
            & stress-free.
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#555D6E] sm:text-lg">
            <strong className="font-semibold text-[#0E1116]">BLUPANT</strong> connects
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
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#FF5C00] px-7 py-3.5 text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(255,92,0,0.65)] transition-colors hover:bg-[#E04F00]"
            >
              Start the 2-Min Survey
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </motion.button>
            <motion.a
              href="#services"
              whileHover={{ scale: 1.02, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center justify-center rounded-full border border-[#D8DBE2] bg-white px-7 py-3.5 text-sm font-semibold text-[#0E1116] transition-colors hover:border-[#0E1116]"
            >
              Explore Our 7 Services
            </motion.a>
          </div>

          {/* Direct Role Jump Pills */}
          <div className="mt-8">
            <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#555D6E] uppercase">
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
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E6E7EC] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#0E1116] transition-colors hover:border-[#FF5C00] hover:bg-[#FFF2EA] hover:text-[#FF5C00]"
                >
                  <Sparkles className="h-3 w-3 text-[#FF5C00]" />
                  {role.label}
                </motion.button>
              ))}
            </div>
          </div>

          {/* Compact Trust Strip */}
          <div className="mt-9 grid max-w-xl grid-cols-3 gap-4 border-t border-[#E6E7EC] pt-6">
            <div className="flex items-start gap-2.5">
              <Users className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C00]" />
              <div>
                <p className="font-display text-sm font-bold text-[#0E1116]">4 Surveys</p>
                <p className="text-xs text-[#555D6E]">Role-tailored</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF5C00]" />
              <div>
                <p className="font-display text-sm font-bold text-[#0E1116]">~2 Minutes</p>
                <p className="text-xs text-[#555D6E]">Quick & guided</p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
              <div>
                <p className="font-display text-sm font-bold text-[#0E1116]">Private</p>
                <p className="text-xs text-[#555D6E]">Direct to team</p>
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
          <div className="animate-gentle-float absolute -top-6 -right-3 z-20 hidden h-20 w-20 items-center justify-center rounded-full border border-[#E6E7EC] bg-white p-1.5 shadow-[0_18px_40px_-14px_rgba(14,17,22,0.22)] sm:flex">
            <img
              src="/images/blu-mark-badge.png"
              alt="Blü mark"
              className="h-full w-full rounded-full object-contain"
            />
          </div>

          <div className="relative rounded-3xl border border-[#E6E7EC] bg-white p-5 shadow-[0_30px_70px_-30px_rgba(14,17,22,0.2)] sm:p-6">
            {/* Preview Card Header */}
            <div className="flex items-center justify-between border-b border-[#E6E7EC] pb-4">
              <div className="flex items-center gap-3">
                <div className="h-11 w-11 overflow-hidden rounded-2xl border border-[#E6E7EC] bg-white p-1">
                  <img
                    src="/images/blu-mark-badge.png"
                    alt="BlüPant Assistant"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#0E1116]">
                    Live Visit Companion
                  </p>
                  <p className="text-xs text-[#555D6E]">
                    Illustrative preview · Family updates ON
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[11px] font-bold text-[#0F766E]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0F766E]" />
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
                        ? 'border-[#FF5C00]/35 shadow-sm'
                        : isDone
                          ? 'border-[#E6E7EC] bg-[#FAFAF8]'
                          : 'border-transparent bg-white hover:border-[#E6E7EC]'
                    }`}
                  >
                    {isCurrent && (
                      <motion.span
                        layoutId="heroTimelineHighlight"
                        transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                        className="pointer-events-none absolute inset-0 rounded-2xl bg-[#FFF2EA]/80"
                      />
                    )}
                    <div className="relative z-10 flex items-start gap-3">
                      <div
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isDone
                            ? 'bg-[#0F766E] text-white'
                            : isCurrent
                              ? 'bg-[#FF5C00] text-white'
                              : 'border border-[#D8DBE2] bg-white text-transparent'
                        }`}
                      >
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <p className="truncate font-display text-sm font-bold text-[#0E1116]">
                            {item.title}
                          </p>
                          <span className="shrink-0 text-[11px] font-semibold text-[#555D6E]">
                            {item.time}
                          </span>
                        </div>
                        <p className="mt-0.5 text-xs leading-relaxed text-[#555D6E]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Bottom Summary Pill */}
            <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#0E1116] px-4 py-3 text-white">
              <div>
                <p className="text-[11px] font-medium text-white/65">
                  Non-clinical hospital support
                </p>
                <p className="font-display text-xs font-bold sm:text-sm">
                  Shaping BLUPANT with your feedback
                </p>
              </div>
              <button
                type="button"
                onClick={() => onSelectRoleAndScroll('customer')}
                className="shrink-0 rounded-full bg-[#FF5C00] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#E04F00]"
              >
                Give Input
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
