import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import { SUBMISSION_EMAIL } from '../config/submission.js'
import ScrollZoom from './ScrollZoom.jsx'

export default function MissionBand({ onStartSurvey }) {
  return (
    <section className="relative overflow-hidden bg-[#0E1116] py-20 text-white sm:py-24">
      {/* Subtle breathing brand-orange radial glow */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.18, 1], opacity: [0.22, 0.34, 0.22] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#FF5C00] blur-[110px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 24, 0], y: [0, -14, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-white/8 blur-3xl"
      />

      <ScrollZoom fromScale={0.92} toScale={1} fromY={24} fromOpacity={0.8}>
        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:items-center">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55 }}
          className="max-w-2xl"
        >
          <div className="mb-5 inline-flex items-center gap-3 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-sm">
            <img
              src="/images/blu-mark-badge.png"
              alt="Blü logo"
              className="h-7 w-7 rounded-full bg-white object-contain p-0.5"
            />
            <span className="text-xs font-bold tracking-[0.14em] text-white uppercase">
              Never Go It Alone
            </span>
          </div>

          <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Because nobody should have to navigate a hospital visit alone.
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:text-base">
            Have an idea, partnership proposal, or hospital story you&apos;d like to share
            directly? Reach our team anytime at{' '}
            <a
              href={`mailto:${SUBMISSION_EMAIL}`}
              className="font-semibold text-[#FF8A3D] underline decoration-[#FF5C00]/50 underline-offset-4 hover:text-white"
            >
              {SUBMISSION_EMAIL}
            </a>
            .
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="flex flex-wrap gap-3"
        >
          <motion.button
            type="button"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={onStartSurvey}
            className="inline-flex items-center gap-2 rounded-full bg-[#FF5C00] px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#E04F00]"
          >
            Share Feedback
            <ArrowUpRight className="h-4 w-4" />
          </motion.button>
          <motion.a
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.96 }}
            href={`mailto:${SUBMISSION_EMAIL}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
          >
            <Mail className="h-4 w-4" />
            Email Us
          </motion.a>
        </motion.div>
        </div>
      </ScrollZoom>
    </section>
  )
}
