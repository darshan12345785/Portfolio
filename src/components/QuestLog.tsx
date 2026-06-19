import { motion } from 'framer-motion'
import { useStoryActions } from '../context/StoryContext'

interface QuestItem {
  id: string
  label: string
  target: string
  isCompleted: boolean
}

export default function QuestLog() {
  const { activeIndex, navigate } = useStoryActions()

  // The final screen is activeIndex === 7 (complete)
  const isFinalScreen = activeIndex === 7

  const quests: QuestItem[] = [
    {
      id: 'engineering',
      label: 'Complete Engineering',
      target: 'journey',
      isCompleted: true,
    },
    {
      id: 'ai-projects',
      label: 'Build AI Projects',
      target: 'levels',
      isCompleted: true,
    },
    {
      id: 'certifications',
      label: 'Earn Industry Certifications',
      target: 'certificates',
      isCompleted: true,
    },
    {
      id: 'leadership',
      label: 'Lead Student Activities',
      target: 'achievements',
      isCompleted: true,
    },
    {
      id: 'career',
      label: 'Join Innovative Software Team',
      target: 'complete',
      isCompleted: isFinalScreen,
    },
  ]

  const handleQuestClick = (target: string) => {
    navigate(target)
  }

  return (
    <div className="w-full rounded-lg border border-neon-cyan/30 bg-cyber-panel/80 p-6 shadow-[0_0_20px_rgba(0,240,255,0.06),inset_0_0_15px_rgba(0,240,255,0.03)] backdrop-blur-md">
      {/* HUD Header style */}
      <div className="mb-6 flex items-center justify-between border-b border-cyber-border pb-3">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-cyan opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-cyan" />
          </span>
          <h2 className="font-display text-sm font-black tracking-[0.2em] text-neon-cyan uppercase">
            Active Quests
          </h2>
        </div>
        <span className="font-mono text-[9px] text-text-muted">
          SYSTEM_OBJECTIVES_V1.4
        </span>
      </div>

      <ul className="space-y-4">
        {quests.map((quest) => (
          <li key={quest.id}>
            <button
              onClick={() => handleQuestClick(quest.target)}
              className="group flex w-full items-center gap-4 text-left transition-transform duration-200 hover:translate-x-1"
            >
              {/* Checkbox item */}
              <div className="relative flex h-5 w-5 shrink-0 items-center justify-center rounded border border-cyber-border bg-cyber-bg transition-colors duration-200 group-hover:border-neon-cyan/50">
                {quest.isCompleted ? (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                    className="flex h-full w-full items-center justify-center rounded bg-neon-cyan/20 text-neon-cyan text-xs font-bold"
                  >
                    ✓
                  </motion.div>
                ) : (
                  <div className="h-2 w-2 animate-pulse rounded bg-neon-magenta/60" />
                )}
              </div>

              {/* Quest Text */}
              <div className="flex-1">
                <span
                  className={`font-mono text-xs font-medium tracking-wide transition-all duration-200 ${
                    quest.isCompleted
                      ? 'text-text-primary/70 line-through decoration-neon-cyan/30'
                      : 'text-text-primary group-hover:text-neon-cyan'
                  }`}
                >
                  {quest.label}
                </span>
              </div>

              {/* Status Indicator */}
              <span
                className={`font-mono text-[8px] tracking-widest uppercase transition-all duration-200 ${
                  quest.isCompleted
                    ? 'text-neon-cyan-dim'
                    : 'text-neon-magenta animate-pulse'
                }`}
              >
                {quest.isCompleted ? '[COMPLETED]' : '[ACTIVE]'}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {/* Footer / Info bar */}
      <div className="mt-6 border-t border-cyber-border pt-4 flex justify-between font-mono text-[9px] text-text-muted">
        <span>Campaign Progress:</span>
        <span className="text-neon-cyan">
          {quests.filter((q) => q.isCompleted).length} / {quests.length} Quests Cleared
        </span>
      </div>
    </div>
  )
}
