import { lazy, Suspense, memo, useEffect } from 'react'
import { ScrollTrigger } from './lib/gsap'
import { setupScrollAnimations } from './lib/scroll-animations'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Timeline from './components/Timeline'
import Footer from './components/Footer'
import StoryMode from './components/StoryMode'
import StoryChapter from './components/StoryChapter'
import { chapters } from './data/chapters'
import { useStoryActions } from './context/StoryContext'

const Skills = lazy(() => import('./components/Skills'))
const Projects = lazy(() => import('./components/Projects'))
const Certificates = lazy(() => import('./components/Certificates'))
const Achievements = lazy(() => import('./components/Achievements'))
const Contact = lazy(() => import('./components/Contact'))
const FinalBossScreen = lazy(() => import('./components/FinalBossScreen'))
const RecruiterView = lazy(() => import('./components/RecruiterView'))

function SectionFallback() {
  return <div className="min-h-[20vh]" aria-hidden />
}

function LazySections() {
  useEffect(() => {
    setupScrollAnimations()
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 300)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <>
      <StoryChapter chapter={chapters[2]}>
        <Skills />
      </StoryChapter>
      <StoryChapter chapter={chapters[3]}>
        <Projects />
      </StoryChapter>
      <StoryChapter chapter={chapters[4]}>
        <Certificates />
      </StoryChapter>
      <StoryChapter chapter={chapters[5]}>
        <Achievements />
      </StoryChapter>
      <StoryChapter chapter={chapters[6]}>
        <Contact />
      </StoryChapter>
      <StoryChapter chapter={chapters[7]}>
        <FinalBossScreen />
      </StoryChapter>
    </>
  )
}

function AppContent() {
  const { recruiterMode } = useStoryActions()

  useEffect(() => {
    ScrollTrigger.refresh()
  }, [recruiterMode])

  return (
    <div className="relative min-h-screen bg-cyber-bg">
      <Navbar />
      {recruiterMode ? (
        <Suspense fallback={<SectionFallback />}>
          <RecruiterView />
        </Suspense>
      ) : (
        <main id="camera-rig" className="will-change-transform">
          <StoryChapter chapter={chapters[0]} fullHeight>
            <Hero />
          </StoryChapter>

          <StoryChapter chapter={chapters[1]}>
            <Timeline />
          </StoryChapter>

          <Suspense fallback={<SectionFallback />}>
            <LazySections />
          </Suspense>
        </main>
      )}
      <Footer />
    </div>
  )
}

function App() {
  return (
    <StoryMode>
      <AppContent />
    </StoryMode>
  )
}

export default memo(App)
