import { memo, useEffect, useRef, type ReactNode } from 'react'
import type { Chapter } from '../data/chapters'
import { useStoryActions } from '../context/StoryContext'
import { ScrollTrigger } from '../lib/gsap'

interface StoryChapterProps {
  chapter: Chapter
  children: ReactNode
  fullHeight?: boolean
}

function StoryChapter({ chapter, children, fullHeight = false }: StoryChapterProps) {
  const { reportChapterEnter } = useStoryActions()
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return

    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top 55%',
      end: 'bottom 45%',
      onEnter: () => reportChapterEnter(chapter),
      onEnterBack: () => reportChapterEnter(chapter),
    })

    return () => trigger.kill()
  }, [chapter, reportChapterEnter])

  return (
    <div
      ref={containerRef}
      data-chapter={chapter.id}
      className={`story-chapter relative ${fullHeight ? 'min-h-screen' : ''}`}
    >
      {children}
    </div>
  )
}

export default memo(StoryChapter)
