import { useState, useCallback, useMemo, useRef, memo, useEffect, type ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { chapters, type Chapter } from '../data/chapters'
import { StoryProvider, useStoryActions } from '../context/StoryContext'
import { useCinematicEngine } from '../hooks/useCinematicEngine'
import ChapterOverlay from './ChapterOverlay'
import StoryProgress from './StoryProgress'
import OpeningSequence from './OpeningSequence'
import AchievementToast from './AchievementToast'
import WorldMap from './WorldMap'

interface StoryModeProps {
  children: ReactNode
}

function StoryModeInner({
  children,
}: {
  children: ReactNode
}) {
  const { recruiterMode } = useStoryActions()
  useCinematicEngine(recruiterMode)
  return <>{children}</>
}

function StoryMode({ children }: StoryModeProps) {
  const [hasStarted, setHasStarted] = useState(false)
  const [activeChapter, setActiveChapter] = useState<Chapter>(chapters[0])
  const [activeIndex, setActiveIndex] = useState(0)
  const [recruiterMode, setRecruiterMode] = useState(false)

  const panelRef = useRef<HTMLDivElement>(null)
  const vignetteRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const numRef = useRef<HTMLSpanElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const taglineRef = useRef<HTMLParagraphElement>(null)

  const overlayRefs = useMemo(
    () => ({
      panel: panelRef,
      vignette: vignetteRef,
      content: contentRef,
      num: numRef,
      title: titleRef,
      tagline: taglineRef,
    }),
    [],
  )

  const handleChapterChange = useCallback((chapter: Chapter, index: number) => {
    setActiveChapter(chapter)
    setActiveIndex(index)
  }, [])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'r' || e.key === 'R') {
        const activeEl = document.activeElement
        if (
          activeEl &&
          (activeEl.tagName === 'INPUT' ||
            activeEl.tagName === 'TEXTAREA' ||
            activeEl.getAttribute('contenteditable') === 'true')
        ) {
          return
        }
        setRecruiterMode((prev) => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    if (recruiterMode) {
      setHasStarted(true)
    }
  }, [recruiterMode])

  return (
    <StoryProvider
      overlayRefs={overlayRefs}
      onChapterChange={handleChapterChange}
      recruiterMode={recruiterMode}
      setRecruiterMode={setRecruiterMode}
      activeChapter={activeChapter}
      activeIndex={activeIndex}
    >
      <AnimatePresence mode="wait">
        {!hasStarted && !recruiterMode && (
          <OpeningSequence onComplete={() => setHasStarted(true)} />
        )}
      </AnimatePresence>

      {(hasStarted || recruiterMode) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
        >
          {!recruiterMode && <ChapterOverlay refs={overlayRefs} />}
          <StoryModeInner>
            {!recruiterMode && (
              <StoryProgress activeChapter={activeChapter} activeIndex={activeIndex} />
            )}
            <AchievementToast />
            <WorldMap />
            <div className="relative">
              {children}
            </div>
          </StoryModeInner>
        </motion.div>
      )}
    </StoryProvider>
  )
}

export default memo(StoryMode)

