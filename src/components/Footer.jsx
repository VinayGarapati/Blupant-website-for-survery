import { ExternalLink, Instagram, Link2, Mail } from 'lucide-react'
import { SOCIAL_LINKS, SUBMISSION_EMAIL } from '../config/submission.js'

export default function Footer({ onSelectRoleAndScroll }) {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-[#DAD9D6] bg-white">
      <div className="mx-auto max-w-7xl px-5 py-12 sm:px-8">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-start">
          <div className="max-w-sm">
            <img
              src="/images/blupant-logo.png"
              alt="BlüPant — Never Go It Alone"
              className="h-11 w-auto object-contain"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#5C6D75]">
              A healthcare assistance platform making hospital visits more convenient,
              accessible, and stress-free for patients and their families.
            </p>
            <a
              href={`mailto:${SUBMISSION_EMAIL}`}
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#172B34] transition-colors hover:text-[#7857FF]"
            >
              <Mail className="h-4 w-4 text-[#FA9344]" />
              {SUBMISSION_EMAIL}
            </a>

            {/* Official Social Links */}
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DAD9D6] bg-[#FBFAF9] px-4 py-2 text-xs font-semibold text-[#172B34] transition-colors hover:border-[#FA9344] hover:bg-[#FFF5EC]"
              >
                <Instagram className="h-4 w-4 text-[#FA9344]" />
                Instagram
                <ExternalLink className="h-3 w-3 text-[#798A92]" />
              </a>
              <a
                href={SOCIAL_LINKS.linktree}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#DAD9D6] bg-[#FBFAF9] px-4 py-2 text-xs font-semibold text-[#172B34] transition-colors hover:border-[#6DC278] hover:bg-[#EEF9F0]"
              >
                <Link2 className="h-4 w-4 text-[#6DC278]" />
                Linktree
                <ExternalLink className="h-3 w-3 text-[#798A92]" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 min-[380px]:grid-cols-2 sm:gap-16">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#172B34] uppercase">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5C6D75]">
                <li>
                  <a href="#services" className="hover:text-[#7857FF]">
                    Our Services
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-[#7857FF]">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#who-it-helps" className="hover:text-[#7857FF]">
                    Who It Helps
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-xs font-bold tracking-wider text-[#172B34] uppercase">
                Surveys
              </p>
              <ul className="mt-4 space-y-2.5 text-sm text-[#5C6D75]">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectRoleAndScroll('customer')}
                    className="hover:text-[#1E4F67]"
                  >
                    Customers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectRoleAndScroll('nurse')}
                    className="hover:text-[#7857FF]"
                  >
                    Nurses
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectRoleAndScroll('physician')}
                    className="hover:text-[#FA9344]"
                  >
                    Physicians
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectRoleAndScroll('assistant')}
                    className="hover:text-[#6DC278]"
                  >
                    Personal Assistants
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#E4EFF3] pt-6 text-xs text-[#5C6D75] sm:flex-row sm:items-center">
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
