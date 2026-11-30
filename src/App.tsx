import { useEffect, useState } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { IntroOverlay } from './components/layout/IntroOverlay'
import { SectionRail } from './components/layout/SectionRail'
import { ProjectDialog } from './components/ui/ProjectDialog'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Stack } from './components/sections/Stack'
import { Work } from './components/sections/Work'
import { useReducedMotion } from './hooks/useMediaQuery'
import { initScroll } from './three/controllers/scroll'
import { SceneLayer } from './three/engine/SceneLayer'

type IntroState = 'visible' | 'leaving' | 'gone'

export function App() {
  const reducedMotion = useReducedMotion()
  const [intro, setIntro] = useState<IntroState>(() =>
    reducedMotion ? 'gone' : 'visible',
  )

  useEffect(() => initScroll(), [])

  useEffect(() => {
    if (reducedMotion) {
      setIntro('gone')
      return
    }
    if (intro !== 'visible') return
    const timer = window.setTimeout(() => setIntro('leaving'), 1250)
    return () => window.clearTimeout(timer)
  }, [intro, reducedMotion])

  useEffect(() => {
    if (intro !== 'leaving') return
    const timer = window.setTimeout(() => setIntro('gone'), 720)
    return () => window.clearTimeout(timer)
  }, [intro])

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-cyan px-5 py-3 font-mono text-[10px] uppercase tracking-[0.16em] text-midnight transition focus:translate-y-0"
      >
        Skip to content
      </a>

      <div className="scroll-progress" aria-hidden="true" />

      <SceneLayer />
      <div className="vignette" aria-hidden="true" />

      <Navbar />
      <SectionRail />

      {/* The page is a transparent layer: only content columns opt back into
          pointer events, so the 3D layer stays interactive on the right. */}
      <main id="main" className="pointer-events-none relative z-10">
        <Hero />
        <About />
        <Work />
        <Stack />
        <Experience />
        <Contact />
      </main>

      <Footer />

      <ProjectDialog />
      <div className="grain" aria-hidden="true" />
      <IntroOverlay state={intro} />
    </>
  )
}
