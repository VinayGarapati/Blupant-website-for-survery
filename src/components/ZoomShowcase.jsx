import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

/**
 * Telescopic scroll-zoom interlude styled with Nourish Care's deep navy-teal (#172B34)
 * paired with vibrant Teal (#66CCCC), Violet (#7857FF), and Warm Orange (#FA9344).
 */
export default function ZoomShowcase({ onEnterSurvey }) {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })

  const progress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 26,
    mass: 0.45,
  })

  const ring1Scale = useTransform(progress, [0, 1], [0.55, 2.35])
  const ring1Opacity = useTransform(progress, [0, 0.25, 0.8, 1], [0.12, 0.48, 0.3, 0.06])

  const ring2Scale = useTransform(progress, [0, 1], [0.35, 1.8])
  const ring2Opacity = useTransform(progress, [0, 0.3, 0.85, 1], [0.06, 0.4, 0.28, 0.08])

  const ring3Scale = useTransform(progress, [0, 1], [0.22, 1.32])
  const glowScale = useTransform(progress, [0, 0.65, 1], [0.5, 1.35, 1.75])
  const glowOpacity = useTransform(progress, [0, 0.5, 1], [0.12, 0.34, 0.16])

  const badgeScale = useTransform(progress, [0, 0.55, 1], [0.58, 1.06, 0.96])
  const badgeY = useTransform(progress, [0, 0.55, 1], [40, -6, -18])
  const badgeOpacity = useTransform(progress, [0, 0.22, 1], [0.35, 1, 1])

  const textScale = useTransform(progress, [0.08, 0.62, 1], [0.76, 1.03, 1])
  const textOpacity = useTransform(progress, [0.08, 0.35, 0.95, 1], [0, 1, 1, 0.92])
  const textY = useTransform(progress, [0.08, 0.62], [38, 0])

  const ctaOpacity = useTransform(progress, [0.38, 0.68], [0, 1])
  const ctaY = useTransform(progress, [0.38, 0.68], [26, 0])
  const ctaScale = useTransform(progress, [0.38, 0.68], [0.88, 1])

  return (
    <section
      ref={containerRef}
      aria-label="BlüPant telescopic highlight"
      className="relative h-[135svh] bg-[#172B34] text-white sm:h-[160svh]"
    >
      <div className="sticky top-0 flex h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-5 sm:px-8">
        {/* Dual Nourish Care ambient glows */}
        <motion.div
          aria-hidden="true"
          style={{ scale: glowScale, opacity: glowOpacity, willChange: 'transform, opacity' }}
          className="pointer-events-none absolute -left-16 h-[280px] w-[280px] rounded-full bg-[#7857FF] blur-[100px] sm:h-[480px] sm:w-[480px] sm:blur-[130px]"
        />
        <motion.div
          aria-hidden="true"
          style={{ scale: glowScale, opacity: glowOpacity, willChange: 'transform, opacity' }}
          className="pointer-events-none absolute -right-16 h-[280px] w-[280px] rounded-full bg-[#66CCCC] blur-[100px] sm:h-[480px] sm:w-[480px] sm:blur-[130px]"
        />

        {/* Expanding telescopic concentric rings */}
        <motion.div
          aria-hidden="true"
          style={{ scale: ring1Scale, opacity: ring1Opacity, willChange: 'transform, opacity' }}
          className="pointer-events-none absolute h-[290px] w-[290px] rounded-full border border-[#66CCCC]/50 sm:h-[460px] sm:w-[460px]"
        />
        <motion.div
          aria-hidden="true"
          style={{ scale: ring2Scale, opacity: ring2Opacity, willChange: 'transform, opacity' }}
          className="pointer-events-none absolute h-[270px] w-[270px] rounded-full border border-[#7857FF]/45 sm:h-[440px] sm:w-[440px]"
        />
        <motion.div
          aria-hidden="true"
          style={{ scale: ring3Scale, opacity: ring2Opacity, willChange: 'transform, opacity' }}
          className="pointer-events-none absolute h-[240px] w-[240px] rounded-full border border-dashed border-[#FA9344]/55 sm:h-[400px] sm:w-[400px]"
        />

        {/* Focal Zooming Content */}
        <div className="relative z-10 flex max-w-3xl flex-col items-center text-center">
          <motion.div
            style={{
              scale: badgeScale,
              y: badgeY,
              opacity: badgeOpacity,
              willChange: 'transform, opacity',
            }}
            className="mb-7 flex h-24 w-24 items-center justify-center rounded-full border-2 border-[#66CCCC]/70 bg-white p-2 shadow-[0_24px_70px_-15px_rgba(120,87,255,0.55)] sm:h-28 sm:w-28"
          >
            <img
              src="/images/blu-mark-badge.png"
              alt="Blü emblem"
              className="h-full w-full rounded-full object-contain"
            />
          </motion.div>

          <motion.div
            style={{
              scale: textScale,
              opacity: textOpacity,
              y: textY,
              willChange: 'transform, opacity',
            }}
          >
            <span className="inline-block rounded-full border border-[#66CCCC]/45 bg-[#66CCCC]/15 px-4 py-1 text-[11px] font-bold tracking-[0.18em] text-[#A5E0DE] uppercase">
              Never Go It Alone
            </span>
            <h2 className="mt-5 font-display text-3xl leading-[1.12] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your voice shapes how{' '}
              <span className="bg-gradient-to-r from-[#66CCCC] via-[#A5E0DE] to-[#FA9344] bg-clip-text text-transparent">
                BLUPANT
              </span>{' '}
              cares.
            </h2>
          </motion.div>

          <motion.div
            style={{
              opacity: ctaOpacity,
              y: ctaY,
              scale: ctaScale,
              willChange: 'transform, opacity',
            }}
            className="mt-7 flex flex-col items-center gap-5"
          >
            <p className="max-w-xl text-sm leading-relaxed text-[#E4EFF3] sm:text-base">
              Whether you&apos;re a patient, family member, nurse, physician, or future
              personal assistant — share your perspective in our 2-minute survey below.
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={onEnterSurvey}
              className="inline-flex items-center gap-2 rounded-full bg-[#FA9344] px-7 py-3.5 text-sm font-bold text-[#172B34] shadow-[0_18px_40px_-14px_rgba(250,147,68,0.75)] transition-colors hover:bg-[#66CCCC]"
            >
              Enter the Survey
              <ArrowDown className="h-4 w-4" />
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
