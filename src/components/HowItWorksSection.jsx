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

const STEP_COLORS = ['bg-[#62C3D6]', 'bg-[#7857FF]', 'bg-[#FA9344]', 'bg-[#6DC278]']

const AUDIENCE_ICONS = {
  HeartHandshake,
  HelpingHand,
  Briefcase,
}

const AUDIENCE_STYLES = [
  'bg-[#EAF8F8] border-[#66CCCC]/35',
  'bg-[#F4F0FF] border-[#7857FF]/25',
  'bg-[#FFF5EC] border-[#FA9344]/35',
]

const AUDIENCE_ICON_BG = ['bg-[#62C3D6] text-white', 'bg-[#7857FF] text-white', 'bg-[#FA9344] text-white']

export default function HowItWorksSection() {
  return (
    <>
      <section
        id="how-it-works"
        className="relative border-y border-[#E4EFF3] bg-[#E4EFF3]/55 py-20 sm:py-28"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <ScrollZoom fromScale={0.91} toScale={1} fromY={24}>
            <div className="mx-auto max-w-2xl text-center">
              <span className="inline-block rounded-full bg-white px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-[#172B34] uppercase ring-1 ring-[#DAD9D6]">
                How BLUPANT Works
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#172B34] sm:text-4xl">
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
                className="pointer-events-none absolute top-11 right-12 left-12 hidden h-[3px] origin-left rounded-full bg-[linear-gradient(90deg,#62C3D6_0%,#7857FF_35%,#FA9344_68%,#6DC278_100%)] lg:block"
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
                    className="group quest-card relative rounded-2xl border border-[#DAD9D6] bg-white p-6 transition-all duration-300 hover:border-[#172B34]/30"
                  >
                    <div className="flex items-center justify-between">
                      <motion.div
                        initial={{ scale: 0.8 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true, amount: 'some' }}
                        transition={{
                          type: 'spring',
                          stiffness: 360,
                          damping: 20,
                          delay: 0.15 + idx * 0.1,
                        }}
                        className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-2xl ${STEP_COLORS[idx % STEP_COLORS.length]} text-white shadow-xs`}
                      >
                        <Icon className="h-5 w-5" />
                      </motion.div>
                      <span className="font-display text-3xl font-extrabold text-[#E4EFF3]">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg font-bold text-[#172B34]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#5C6D75]">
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
                    className={`flex items-start gap-4 rounded-2xl border p-6 transition-all duration-300 hover:shadow-xs ${AUDIENCE_STYLES[idx % AUDIENCE_STYLES.length]}`}
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${AUDIENCE_ICON_BG[idx % AUDIENCE_ICON_BG.length]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#172B34]">
                        {group.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#5C6D75]">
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
