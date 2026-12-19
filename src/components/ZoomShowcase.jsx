import { useRef } from 'react'
import { motion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

/**
 * Telescopic scroll-zoom interlude between "Who It Helps" and the Survey.
 * As the reader scrolls through this pinned viewport band, concentric rings
 * expand outward and the BlüPant emblem & message zoom toward the viewer,
 * creating the illusion of flying straight into the survey experience.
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

  // Concentric depth rings fly outward toward the camera
  const ring1Scale = useTransform(progress, [0, 1], [0.55, 2.35])
  const ring1Opacity = useTransform(progress, [0, 0.25, 0.8, 1], [0.1, 0.42, 0.28, 0.05])

  const ring2Scale = useTransform(progress, [0, 1], [0.35, 1.8])
  const ring2Opacity = useTransform(progress, [0, 0.3, 0.85, 1], [0.05, 0.35, 0.25, 0.08])

  const ring3Scale = useTransform(progress, [0, 1], [0.22, 1.32])
  const glowScale = useTransform(progress, [0, 0.65, 1], [0.5, 1.35, 1.75])
  const glowOpacity = useTransform(progress, [0, 0.5, 1], [0.15, 0.4, 0.2])

  // Focal Blü emblem zooms in dramatically, settles cleanly
  const badgeScale = useTransform(progress, [0, 0.55, 1], [0.58, 1.06, 0.96])
  const badgeY = useTransform(progress, [0, 0.55, 1], [40, -6, -18])
  const badgeOpacity = useTransform(progress, [0, 0.22, 1], [0.35, 1, 1])

  // Headline zooms into focus behind the badge
  const textScale = useTransform(progress, [0.08, 0.62, 1], [0.76, 1.03, 1])
  const textOpacity = useTransform(progress, [0.08, 0.35, 0.95, 1], [0, 1, 1, 0.92])
  const textY = useTransform(progress, [0.08, 0.62], [38, 0])

  // Secondary subtitle + CTA glide in at peak zoom
  const ctaOpacity = useTransform(progress, [0.38, 0.68], [0, 1])
  const ctaY = useTransform(progress, [0.38, 0.68], [26, 0])
  const ctaScale = useTransform(progress, [0.38, 0.68], [0.88, 1])

  return (
    <section
      ref={containerRef}
      aria-label="BlüPant telescopic highlight"
      className="relative h-[145vh] bg-[#0E1116] text-white sm:h-[165vh]"
    >
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-5 sm:px-8">
        {/* Ambient radial orange depth glow */}
        <motion.div
          aria-hidden="true"
          style={{ scale: glowScale, opacity: glowOpacity, willChange: 'transform, opacity' }}
          className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#FF5C00] blur-[120px] sm:h-[540px] sm:w-[540px]"
        />

        {/* Expanding telescopic concentric rings */}
        <motion.div
          aria-hidden="true"
          style={{ scale: ring1Scale, opacity: ring1Opacity, willChange: 'transform, opacity' }}
          className="pointer-events-none absolute h-[480px] w-[480px] rounded-full border border-[#FF5C00]/55"
        />
        <motion.div
          aria-hidden="true"
          style={{ scale: ring2Scale, opacity: ring2Opacity, willChange: 'transform, opacity' }}
          className="pointer-events-none absolute h-[460px] w-[460px] rounded-full border border-white/25"
        />
        <motion.div
          aria-hidden="true"
          style={{ scale: ring3Scale, opacity: ring2Opacity, willChange: 'transform, opacity' }}
          className="pointer-events-none absolute h-[420px] w-[420px] rounded-full border border-dashed border-[#FF8A3D]/45"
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
            className="mb-7 flex h-24 w-24 items-center justify-center rounded-full border border-white/15 bg-white p-2 shadow-[0_24px_70px_-15px_rgba(255,92,0,0.5)] sm:h-28 sm:w-28"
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
            <span className="inline-block rounded-full border border-[#FF5C00]/45 bg-[#FF5C00]/15 px-4 py-1 text-[11px] font-bold tracking-[0.18em] text-[#FF8A3D] uppercase">
              Never Go It Alone
            </span>
            <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Your voice shapes how{' '}
              <span className="text-[#FF5C00]">BLUPANT</span> cares.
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
            <p className="max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
              Whether you&apos;re a patient, family member, nurse, physician, or future
              personal assistant — step inside our 2-minute survey below.
            </p>
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={onEnterSurvey}
              className="inline-flex items-center gap-2 rounded-full bg-[#FF5C00] px-7 py-3.5 text-sm font-bold text-white shadow-[0_18px_40px_-14px_rgba(255,92,0,0.85)] transition-colors hover:bg-[#E04F00]"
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
