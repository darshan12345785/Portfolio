import { memo } from 'react'
import type { Chapter } from '../data/chapters'
import { chapters } from '../data/chapters'
import { useStoryActions } from '../context/StoryContext'

interface StoryProgressProps {
  activeChapter: Chapter
  activeIndex: number
}

function StoryProgress({ activeChapter, activeIndex }: StoryProgressProps) {
  const { navigate } = useStoryActions()
  const progress = ((activeIndex + 1) / chapters.length) * 100

  return (
    <div className="story-hud pointer-events-none fixed right-4 bottom-6 z-[90] md:right-8 md:bottom-8">
      <div className="pointer-events-auto rounded-lg border border-cyber-border/80 bg-cyber-bg/85 px-4 py-3 backdrop-blur-xl">
        <div className="mb-2 flex items-center justify-between gap-6">
          <span className="font-mono text-[9px] tracking-[0.3em] text-text-muted uppercase">
            Story Mode
          </span>
          <span className="font-mono text-[9px] text-neon-cyan">
            {activeChapter.num}/{String(chapters.length).padStart(2, '0')}
          </span>
        </div>

        <p className="font-display text-xs font-bold tracking-wider text-text-primary">
          {activeChapter.title}
        </p>

        <div className="mt-2 h-1 w-36 overflow-hidden rounded-full bg-cyber-border md:w-44">
          <div
            className="h-full rounded-full bg-gradient-to-r from-neon-cyan-dim to-neon-cyan transition-[width] duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-3 hidden items-center gap-1.5 md:flex">
          {chapters.map((ch, i) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => navigate(ch.sectionId)}
              className={`h-1.5 rounded-full transition-all duration-200 ${
                i === activeIndex
                  ? 'w-6 bg-neon-cyan'
                  : i < activeIndex
                    ? 'w-1.5 bg-neon-cyan/50 hover:bg-neon-cyan'
                    : 'w-1.5 bg-cyber-border hover:bg-text-muted'
              }`}
              aria-label={`Go to ${ch.title}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default memo(StoryProgress)
