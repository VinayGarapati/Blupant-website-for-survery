import { motion } from 'framer-motion'
import { ArrowUpRight, Instagram, Link2, Mail } from 'lucide-react'
import { SOCIAL_LINKS, SUBMISSION_EMAIL } from '../config/submission.js'
import ScrollZoom from './ScrollZoom.jsx'

export default function MissionBand({ onStartSurvey }) {
  return (
    <section className="relative overflow-hidden bg-[#172B34] py-20 text-white sm:py-24">
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.18, 1], opacity: [0.18, 0.3, 0.18] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-0 bottom-0 h-80 w-80 rounded-full bg-[#66CCCC] blur-[120px]"
      />
      <motion.div
        aria-hidden="true"
        animate={{ x: [0, 24, 0], y: [0, -14, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 -left-16 h-72 w-72 rounded-full bg-[#7857FF]/30 blur-3xl"
      />

      <ScrollZoom fromScale={0.92} toScale={1} fromY={24} fromOpacity={0.8}>
        <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-10 px-5 sm:px-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-5 inline-flex items-center gap-3 rounded-full bg-white/10 px-3 py-1.5 backdrop-blur-xs">
              <img
                src="/images/blu-mark-badge.png"
                alt="Blü logo"
                className="h-7 w-7 rounded-full bg-white object-contain p-0.5"
              />
              <span className="text-xs font-bold tracking-[0.14em] text-[#A5E0DE] uppercase">
                Never Go It Alone
              </span>
            </div>

            <h2 className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Because nobody should have to navigate a hospital visit alone.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[#E4EFF3] sm:text-base">
              Follow our journey, explore all official links, or reach us at{' '}
              <a
                href={`mailto:${SUBMISSION_EMAIL}`}
                className="font-semibold text-[#FA9344] underline decoration-[#FA9344]/60 underline-offset-4 hover:text-white"
              >
                {SUBMISSION_EMAIL}
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={onStartSurvey}
              className="inline-flex items-center gap-2 rounded-full bg-[#FA9344] px-6 py-3.5 text-sm font-bold text-[#172B34] transition-colors hover:bg-[#66CCCC]"
            >
              Share Feedback
              <ArrowUpRight className="h-4 w-4" />
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#66CCCC]/45 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <Instagram className="h-4 w-4 text-[#FA9344]" />
              Instagram
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href={SOCIAL_LINKS.linktree}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#66CCCC]/45 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <Link2 className="h-4 w-4 text-[#A5E0DE]" />
              Linktree
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.96 }}
              href={`mailto:${SUBMISSION_EMAIL}`}
              className="inline-flex items-center gap-2 rounded-full border border-[#66CCCC]/45 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
            >
              <Mail className="h-4 w-4 text-[#A5E0DE]" />
              Email Us
            </motion.a>
          </div>
        </div>
      </ScrollZoom>
    </section>
  )
}
