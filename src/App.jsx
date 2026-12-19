import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import ServicesSection from './components/ServicesSection.jsx'
import HowItWorksSection from './components/HowItWorksSection.jsx'
import ZoomShowcase from './components/ZoomShowcase.jsx'
import SurveySection from './components/SurveySection.jsx'
import MissionBand from './components/MissionBand.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const [activeRoleId, setActiveRoleId] = useState('customer')

  const scrollToSurvey = () => {
    const el = document.getElementById('survey')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleSelectRoleAndScroll = (roleId) => {
    if (roleId) setActiveRoleId(roleId)
    // Slight delay lets React highlight the selected role cleanly as scrolling begins
    requestAnimationFrame(() => scrollToSurvey())
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen overflow-x-clip bg-[#FAFAF8] text-[#0E1116]">
        <Navbar onStartSurvey={() => scrollToSurvey()} />
        <main>
          <Hero onSelectRoleAndScroll={handleSelectRoleAndScroll} />
          <ServicesSection />
          <HowItWorksSection />
          <ZoomShowcase onEnterSurvey={() => scrollToSurvey()} />
          <SurveySection
            activeRoleId={activeRoleId}
            onRoleChange={setActiveRoleId}
          />
          <MissionBand onStartSurvey={() => scrollToSurvey()} />
        </main>
        <Footer onSelectRoleAndScroll={handleSelectRoleAndScroll} />
      </div>
    </MotionConfig>
  )
}
