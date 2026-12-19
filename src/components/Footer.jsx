import { Mail } from 'lucide-react'
import { SUBMISSION_EMAIL } from '../config/submission.js'

export default function Footer({ onSelectRoleAndScroll }) {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#E6E7EC] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <img
              src="/images/blupant-logo.png"
              alt="BlüPant — Never Go It Alone"
              className="h-11 w-auto object-contain"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#555D6E]">
              A healthcare assistance platform making hospital visits more convenient,
              accessible, and stress-free for patients and their families.
            </p>
            <a
              href={`mailto:${SUBMISSION_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0E1116] transition-colors hover:text-[#FF5C00]"
            >
              <Mail className="h-4 w-4 text-[#FF5C00]" />
              {SUBMISSION_EMAIL}
            </a>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:gap-16">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#0E1116] uppercase">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#555D6E]">
                <li>
                  <a href="#services" className="hover:text-[#FF5C00]">
                    Our Services
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#FF5C00]">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#who-it-helps" className="hover:text-[#FF5C00]">
                    Who It Helps
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold tracking-wider text-[#0E1116] uppercase">
                Surveys
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#555D6E]">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectRoleAndScroll('customer')}
                    className="hover:text-[#FF5C00]"
                  >
                    Customers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectRoleAndScroll('nurse')}
                    className="hover:text-[#FF5C00]"
                  >
                    Nurses
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectRoleAndScroll('physician')}
                    className="hover:text-[#FF5C00]"
                  >
                    Physicians
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectRoleAndScroll('assistant')}
                    className="hover:text-[#FF5C00]"
                  >
                    Personal Assistants
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E6E7EC] pt-6 text-xs text-[#6B7384] sm:flex-row sm:items-center">
          <p>© {year} BLUPANT. All rights reserved.</p>
          <p>
            Non-clinical healthcare assistance platform · Early validation &amp; community
            survey
          </p>
        </div>
      </div>
    </footer>
  )
}
