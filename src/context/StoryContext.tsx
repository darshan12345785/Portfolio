import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from 'react'
import { chapters, type Chapter } from '../data/chapters'
import {
  playStartTransition,
  navigateToSection,
  handleChapterEnter,
} from '../lib/cinematic'
import {
  resolveChapterOverlay,
  type ChapterOverlayRefs,
} from '../components/ChapterOverlay'

interface StoryContextValue {
  playStart: () => void
  navigate: (sectionId: string) => void
  reportChapterEnter: (chapter: Chapter) => void
  recruiterMode: boolean
  setRecruiterMode: (val: boolean) => void
  activeChapter: Chapter
  activeIndex: number
}

const StoryContext = createContext<StoryContextValue | null>(null)

interface StoryProviderProps {
  children: ReactNode
  overlayRefs: ChapterOverlayRefs
  onChapterChange: (chapter: Chapter, index: number) => void
  recruiterMode: boolean
  setRecruiterMode: (val: boolean) => void
  activeChapter: Chapter
  activeIndex: number
}

export function StoryProvider({
  children,
  overlayRefs,
  onChapterChange,
  recruiterMode,
  setRecruiterMode,
  activeChapter,
  activeIndex,
}: StoryProviderProps) {
  const reportChapterEnter = useCallback(
    (chapter: Chapter) => {
      const index = chapters.findIndex((c) => c.id === chapter.id)
      if (index === -1) return

      handleChapterEnter(
        chapter,
        index,
        resolveChapterOverlay(overlayRefs),
        onChapterChange,
      )
    },
    [overlayRefs, onChapterChange],
  )

  const playStart = useCallback(() => {
    playStartTransition(resolveChapterOverlay(overlayRefs), onChapterChange)
  }, [overlayRefs, onChapterChange])

  const navigate = useCallback(
    (sectionId: string) => {
      const index = chapters.findIndex((c) => c.sectionId === sectionId)
      const chapter = chapters[index]
      if (index === -1) return

      navigateToSection(sectionId)
      if (chapter) {
        onChapterChange(chapter, index)
      }
    },
    [onChapterChange],
  )

  const value = useMemo(
    () => ({
      playStart,
      navigate,
      reportChapterEnter,
      recruiterMode,
      setRecruiterMode,
      activeChapter,
      activeIndex,
    }),
    [playStart, navigate, reportChapterEnter, recruiterMode, setRecruiterMode, activeChapter, activeIndex],
  )

  return <StoryContext.Provider value={value}>{children}</StoryContext.Provider>
}

export function useStoryActions() {
  const ctx = useContext(StoryContext)
  if (!ctx) {
    throw new Error('useStoryActions must be used within StoryProvider')
  }
  return ctx
}

