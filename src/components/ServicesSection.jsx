import { motion } from 'framer-motion'
import {
  Accessibility,
  Ambulance,
  CalendarCheck2,
  CarFront,
  ClipboardCheck,
  Clock4,
  FileText,
  Pill,
  UserCheck,
} from 'lucide-react'
import { SERVICES } from '../data/siteContent.js'
import ScrollZoom from './ScrollZoom.jsx'

const ICON_MAP = {
  CalendarCheck2,
  Clock4,
  UserCheck,
  Accessibility,
  Ambulance,
  FileText,
  Pill,
  CarFront,
  ClipboardCheck,
}

// Nourish Care rotating card accents
const CARD_ACCENTS = [
  { bg: 'bg-[#62C3D6]/15', text: 'text-[#1E4F67]', bar: 'from-[#66CCCC] to-[#62C3D6]', hoverBg: 'group-hover:bg-[#62C3D6]' },
  { bg: 'bg-[#7857FF]/12', text: 'text-[#3E4681]', bar: 'from-[#7857FF] to-[#3E4681]', hoverBg: 'group-hover:bg-[#7857FF]' },
  { bg: 'bg-[#FA9344]/15', text: 'text-[#9A4E10]', bar: 'from-[#FA9344] to-[#F76069]', hoverBg: 'group-hover:bg-[#FA9344]' },
  { bg: 'bg-[#6DC278]/16', text: 'text-[#285E31]', bar: 'from-[#6DC278] to-[#66CCCC]', hoverBg: 'group-hover:bg-[#6DC278]' },
]

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollZoom fromScale={0.93} toScale={1} fromY={22}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#EAF8F8] px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-[#1E4F67] uppercase ring-1 ring-[#66CCCC]/40">
                Planned Assistance Services
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#172B34] sm:text-4xl">
                Everything outside the doctor&apos;s room, handled with care.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#5C6D75] sm:text-base">
              Help us prioritize which of these 7 non-clinical services matter most in your
              city through the survey below.
            </p>
          </div>
        </ScrollZoom>

        <ScrollZoom fromScale={0.94} toScale={1} fromY={30} fromOpacity={0.82}>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service, index) => {
              const Icon = ICON_MAP[service.icon] || UserCheck
              const accent = CARD_ACCENTS[index % CARD_ACCENTS.length]
              const isOrphanLast = SERVICES.length % 3 === 1 && index === SERVICES.length - 1
              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 24, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{
                    duration: 0.48,
                    delay: Math.min(index * 0.06, 0.42),
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  whileHover={{ y: -6 }}
                  className={`group quest-card relative flex flex-col overflow-hidden rounded-2xl border border-[#DAD9D6] bg-[#FBFAF9] p-5 transition-all duration-300 hover:border-[#172B34]/25 hover:bg-white sm:p-6 ${
                    isOrphanLast
                      ? 'sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.625rem)] lg:col-span-1 lg:col-start-2 lg:max-w-none'
                      : ''
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r ${accent.bar} transition-transform duration-300 group-hover:scale-x-100`}
                  />
                  <div className="flex items-center justify-between">
                    <motion.div
                      whileHover={{ rotate: [0, -8, 8, 0] }}
                      transition={{ duration: 0.4 }}
                      className={`flex h-12 w-12 items-center justify-center rounded-2xl ${accent.bg} ${accent.text} transition-all duration-300 ${accent.hoverBg} group-hover:text-white`}
                    >
                      <Icon className="h-5 w-5" />
                    </motion.div>
                    <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-bold text-[#5C6D75] ring-1 ring-[#DAD9D6]">
                      {service.accent}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold text-[#172B34]">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C6D75]">
                    {service.description}
                  </p>
                </motion.article>
              )
            })}
          </div>
        </ScrollZoom>
      </div>
    </section>
  )
}
