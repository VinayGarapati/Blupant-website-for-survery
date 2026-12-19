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

export default function ServicesSection() {
  return (
    <section id="services" className="relative bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <ScrollZoom fromScale={0.93} toScale={1} fromY={22}>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-block rounded-full bg-[#FFF2EA] px-3.5 py-1 text-xs font-bold tracking-[0.12em] text-[#FF5C00] uppercase">
                Planned Assistance Services
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0E1116] sm:text-4xl">
                Everything outside the doctor&apos;s room, handled with care.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[#555D6E] sm:text-base">
              Help us prioritize which of these 7 non-clinical services matter most in your
              city through the survey below.
            </p>
          </div>
        </ScrollZoom>

        <ScrollZoom fromScale={0.94} toScale={1} fromY={30} fromOpacity={0.82}>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, index) => {
            const Icon = ICON_MAP[service.icon] || UserCheck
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
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-[#E6E7EC] bg-[#FAFAF8] p-6 transition-all duration-300 hover:border-[#FF5C00]/40 hover:bg-white hover:shadow-[0_22px_50px_-24px_rgba(14,17,22,0.24)] ${
                  isOrphanLast ? 'lg:col-start-2' : ''
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-[#FF5C00] to-[#FF8A3D] transition-transform duration-300 group-hover:scale-x-100"
                />
                <div className="flex items-center justify-between">
                  <motion.div
                    whileHover={{ rotate: [0, -8, 8, 0] }}
                    transition={{ duration: 0.4 }}
                    className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#0E1116] shadow-sm ring-1 ring-[#E6E7EC] transition-all duration-300 group-hover:bg-[#FF5C00] group-hover:text-white group-hover:ring-[#FF5C00]"
                  >
                    <Icon className="h-5 w-5" />
                  </motion.div>
                  <span className="rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#555D6E] ring-1 ring-[#E6E7EC] transition-colors group-hover:text-[#FF5C00] group-hover:ring-[#FF5C00]/30">
                    {service.accent}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#0E1116]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#555D6E]">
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
