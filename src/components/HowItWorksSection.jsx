import { motion } from 'framer-motion'
import {
  BellRing,
  Briefcase,
  FileSpreadsheet,
  HeartHandshake,
  HelpingHand,
  MousePointerClick,
  ShieldCheck,
} from 'lucide-react'
import { AUDIENCE_GROUPS, HOW_IT_WORKS } from '../data/siteContent.js'
import ScrollZoom from './ScrollZoom.jsx'

const STEP_ICONS = {
  MousePointerClick,
  FileSpreadsheet,
  ShieldCheck,
  BellRing,
}

const AUDIENCE_ICONS = {
  HeartHandshake,
  HelpingHand,
  Briefcase,
}

export default function HowItWorksSection() {
  return (
    <>
      <section
        id="how-it-works"
        className="relative border-y border-[#E6E7EC] bg-[#FAFAF8] py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ScrollZoom fromScale={0.91} toScale={1} fromY={24}>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-[#0E1116] uppercase ring-1 ring-[#E6E7EC]">
                How BLUPANT Works
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0E1116] sm:text-4xl">
                From booking to calm return, in four clear steps.
              </h2>
            </div>
          </ScrollZoom>

          <ScrollZoom fromScale={0.93} toScale={1} fromY={26} fromOpacity={0.82}>
            <div className="relative mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {/* Desktop scroll-animated connecting rail */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute top-11 right-12 left-12 hidden h-[2px] origin-left bg-gradient-to-r from-[#FF5C00]/25 via-[#FF5C00] to-[#FF5C00]/25 lg:block"
            />

            {HOW_IT_WORKS.map((item, idx) => {
              const Icon = STEP_ICONS[item.icon] || ShieldCheck
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -5 }}
                  className="group relative rounded-2xl border border-[#E6E7EC] bg-white p-6 shadow-[0_10px_30px_-24px_rgba(14,17,22,0.2)] transition-shadow duration-300 hover:border-[#FF5C00]/40 hover:shadow-[0_20px_45px_-26px_rgba(14,17,22,0.24)]"
                >
                  <div className="flex items-center justify-between">
                    <motion.div
                      initial={{ scale: 0.8 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{ type: 'spring', stiffness: 360, damping: 20, delay: 0.15 + idx * 0.1 }}
                      className="relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0E1116] text-white shadow-sm transition-colors duration-300 group-hover:bg-[#FF5C00]"
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                    <span className="font-display text-3xl font-extrabold text-[#FF5C00]/20">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="mt-5 font-display text-lg font-bold text-[#0E1116]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#555D6E]">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
            </div>
          </ScrollZoom>
        </div>
      </section>

      <section id="who-it-helps" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ScrollZoom fromScale={0.92} toScale={1} fromY={24} fromOpacity={0.82}>
            <div className="grid gap-5 md:grid-cols-3">
              {AUDIENCE_GROUPS.map((group, idx) => {
                const Icon = AUDIENCE_ICONS[group.icon] || HeartHandshake
                return (
                  <motion.div
                    key={group.title}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    whileHover={{ y: -4 }}
                    className="flex items-start gap-4 rounded-2xl border border-[#E6E7EC] bg-[#FAFAF8] p-6 transition-all duration-300 hover:border-[#FF5C00]/35 hover:bg-white hover:shadow-sm"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF2EA] text-[#FF5C00]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#0E1116]">
                        {group.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#555D6E]">
                        {group.description}
                      </p>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </ScrollZoom>
        </div>
      </section>
    </>
  )
}
