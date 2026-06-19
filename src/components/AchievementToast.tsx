import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useStoryActions } from '../context/StoryContext'

interface Toast {
  id: string
  title: string
  description: string
  icon: string
}

const ACHIEVEMENT_MAP: Record<string, { description: string; icon: string }> = {
  skills: {
    description: 'Data Science Explorer',
    icon: '📊',
  },
  levels: {
    description: 'AI Project Builder',
    icon: '🤖',
  },
  certificates: {
    description: 'Continuous Learner',
    icon: '📚',
  },
  achievements: {
    description: 'Club Vice President',
    icon: '🏆',
  },
  complete: {
    description: 'Software Engineer Ready',
    icon: '🚀',
  },
}

export default function AchievementToast() {
  const { activeChapter, recruiterMode } = useStoryActions()
  const [toasts, setToasts] = useState<Toast[]>([])
  const [unlocked, setUnlocked] = useState<Set<string>>(new Set())

  useEffect(() => {
    // Disable achievement toasts in recruiter mode
    if (recruiterMode) return

    const chapterId = activeChapter.id
    if (ACHIEVEMENT_MAP[chapterId] && !unlocked.has(chapterId)) {
      // Unlock achievement
      setUnlocked((prev) => {
        const next = new Set(prev)
        next.add(chapterId)
        return next
      })

      const details = ACHIEVEMENT_MAP[chapterId]
      const newToast: Toast = {
        id: `${chapterId}-${Date.now()}`,
        title: 'Achievement Unlocked',
        description: details.description,
        icon: details.icon,
      }

      setToasts((prev) => [...prev, newToast])

      // Auto dismiss after 3 seconds
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== newToast.id))
      }, 3000)
    }
  }, [activeChapter.id, recruiterMode, unlocked])

  return (
    <div className="pointer-events-none fixed top-20 right-4 z-[100] flex w-full max-w-sm flex-col gap-3 sm:right-6 md:right-8">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 50, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30, y: 0, scale: 0.95, transition: { duration: 0.25 } }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="pointer-events-auto flex w-full items-center gap-4 rounded-lg border border-neon-cyan/40 bg-cyber-panel/90 p-4 shadow-[0_0_15px_rgba(0,240,255,0.2)] backdrop-blur-md"
          >
            {/* Glow effect */}
            <div className="absolute inset-0 -z-10 rounded-lg bg-neon-cyan/5 blur-sm" />

            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded border border-neon-cyan/30 bg-cyber-bg font-mono text-xl text-neon-cyan shadow-[inset_0_0_8px_rgba(0,240,255,0.2)]">
              {toast.icon}
            </div>

            <div className="flex-1">
              <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-neon-cyan uppercase">
                {toast.title}
              </span>
              <h4 className="font-display text-sm font-black text-text-primary tracking-wide mt-0.5">
                {toast.description}
              </h4>
            </div>

            {/* Corner cyber decorations */}
            <div className="absolute top-1.5 right-1.5 h-1 w-1 rounded-full bg-neon-cyan" />
            <div className="absolute bottom-1.5 left-1.5 h-1 w-1 rounded-full bg-neon-cyan" />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
