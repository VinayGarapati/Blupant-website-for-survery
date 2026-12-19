import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Who It Helps', href: '#who-it-helps' },
  { label: 'Survey', href: '#survey' },
]

export default function Navbar({ onStartSurvey }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSurveyClick = (e) => {
    e.preventDefault()
    setMobileOpen(false)
    onStartSurvey?.()
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E6E7EC]/90 bg-white/88 py-3 shadow-[0_6px_30px_-20px_rgba(14,17,22,0.22)] backdrop-blur-xl'
          : 'bg-white/70 py-4 backdrop-blur-md'
      }`}
    >
      {/* Scroll progress accent rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[2.5px] origin-left bg-gradient-to-r from-[#FF5C00] via-[#FF8A3D] to-[#0E1116]"
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          className="flex shrink-0 items-center rounded-lg focus-visible:outline-[#FF5C00]"
          aria-label="BlüPant Home"
        >
          <img
            src="/images/blupant-logo.png"
            alt="BlüPant — Never Go It Alone"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-medium text-[#555D6E] transition-colors hover:text-[#0E1116]"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-[#FF5C00] transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#survey"
            onClick={handleSurveyClick}
            className="group inline-flex items-center gap-2 rounded-full bg-[#0E1116] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#FF5C00]"
          >
            Take the Survey
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E6E7EC] bg-white text-[#0E1116] md:hidden"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-[#E6E7EC] bg-white md:hidden"
          >
            <div className="space-y-1 px-5 py-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-[#0E1116] transition-colors hover:bg-[#FFF2EA] hover:text-[#FF5C00]"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#survey"
                onClick={handleSurveyClick}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-[#FF5C00] px-5 py-3 text-sm font-semibold text-white"
              >
                Take the Survey
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
