import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Spotlight from './components/Spotlight'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Research from './components/Research'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Lightbox from './components/Lightbox'
import { CERTIFICATE_VAULT } from './data/portfolioData'

export default function App() {
  const [singleCert, setSingleCert] = useState(null)
  const [vaultIndex, setVaultIndex] = useState(null)

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#07080d] text-slate-100">
        {/* 48px cyan engineering grid overlay */}
        <div aria-hidden="true" className="engineering-grid pointer-events-none fixed inset-0 z-0" />

        {/* Subtle ambient corner glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0"
          style={{
            backgroundImage:
              'radial-gradient(ellipse 55% 40% at 15% 10%, rgba(56, 189, 248, 0.08), transparent 60%), radial-gradient(ellipse 50% 40% at 85% 25%, rgba(139, 92, 246, 0.08), transparent 60%), radial-gradient(ellipse 55% 40% at 50% 95%, rgba(16, 185, 129, 0.05), transparent 65%)',
          }}
        />

        {/* Desktop cursor-following radial cyan spotlight */}
        <Spotlight />

        <Navbar />

        <main className="relative z-20">
          <Hero />
          <About />
          <Skills />
          <Experience onOpenCertificate={(cert) => setSingleCert(cert)} />
          <Projects />
          <Research />
          <Achievements onOpenVaultIndex={(idx) => setVaultIndex(idx)} />
          <Contact />
        </main>

        {/* Single-certificate view-only lightbox (ISRO internship) */}
        <Lightbox
          items={singleCert ? [singleCert] : []}
          currentIndex={singleCert ? 0 : null}
          onClose={() => setSingleCert(null)}
          onNavigate={() => {}}
        />

        {/* Keyboard-navigable Certificate Vault lightbox */}
        <Lightbox
          items={CERTIFICATE_VAULT}
          currentIndex={vaultIndex}
          onClose={() => setVaultIndex(null)}
          onNavigate={(idx) => setVaultIndex(idx)}
        />
      </div>
    </MotionConfig>
  )
}
