import { useState, useEffect, useCallback, memo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface OpeningSequenceProps {
  onComplete: () => void
}

const profileData = [
  'Player Name: Darshan Alva',
  'Class: Software Engineer',
  'Level: Graduate',
  'Specialization: Computer Science & Engineering',
  'Current Quest: Seeking Software Engineer Opportunities',
]

function OpeningSequence({ onComplete }: OpeningSequenceProps) {
  const [phase, setPhase] = useState<'loading' | 'profile'>('loading')
  const [progress, setProgress] = useState(0)
  const [displayedLines, setDisplayedLines] = useState<number>(0)

  // Phase 1: Loading
  useEffect(() => {
    if (phase !== 'loading') return
    const duration = 2500
    const interval = 20
    const step = 100 / (duration / interval)
    
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => setPhase('profile'), 500)
          return 100
        }
        return prev + step
      })
    }, interval)

    return () => clearInterval(timer)
  }, [phase])

  // Phase 2: Profile Reveal
  useEffect(() => {
    if (phase !== 'profile') return
    if (displayedLines < profileData.length) {
      const timer = setTimeout(() => {
        setDisplayedLines(prev => prev + 1)
      }, 700)
      return () => clearTimeout(timer)
    }
  }, [phase, displayedLines])

  const handleStart = useCallback(() => {
    onComplete()
  }, [onComplete])

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Enter' && phase === 'profile' && displayedLines === profileData.length) {
        handleStart()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [phase, displayedLines, handleStart])

  return (
    <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black font-mono overflow-hidden">
      <AnimatePresence mode="wait">
        {phase === 'loading' ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8 }}
            className="w-full max-w-sm px-6 text-center"
          >
            <p className="mb-4 text-xs tracking-[0.4em] text-neon-cyan/80 uppercase">
              Initializing System...
            </p>
            <div className="relative mb-4 h-1 w-full overflow-hidden rounded-full bg-cyber-border">
              <motion.div
                className="h-full bg-neon-cyan shadow-[0_0_15px_rgba(0,255,255,0.5)]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="font-mono text-[10px] tracking-widest text-text-muted uppercase">
              Loading Save File... {Math.round(progress)}%
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="profile"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-lg px-8"
          >
            <div className="relative rounded-lg border border-neon-cyan/20 bg-cyber-panel/30 p-8 py-10 backdrop-blur-xl shadow-2xl">
              <div className="absolute top-0 left-8 h-px w-24 bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />
              
              <div className="mb-8 flex items-center gap-4">
                <div className="h-2 w-2 rounded-full bg-neon-cyan animate-pulse" />
                <h2 className="text-xs font-bold tracking-[0.3em] text-neon-cyan uppercase">
                  Player Profile Detected
                </h2>
              </div>

              <div className="space-y-4 text-left">
                {profileData.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ 
                      opacity: i < displayedLines ? 1 : 0,
                      x: i < displayedLines ? 0 : -10 
                    }}
                    className="flex items-baseline gap-3"
                  >
                    <span className="text-[10px] text-neon-cyan/40">{i < 9 ? `0${i+1}` : i+1}</span>
                    <p className="text-xs leading-relaxed tracking-wider text-text-primary md:text-sm">
                      {line}
                      {i === displayedLines - 1 && i < profileData.length - 1 && (
                        <span className="ml-1 h-3 w-1.5 inline-block bg-neon-cyan animate-pulse" />
                      )}
                    </p>
                  </motion.div>
                ))}
              </div>

              {displayedLines === profileData.length && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-12 flex flex-col items-center gap-4"
                >
                  <button
                    onClick={handleStart}
                    className="group relative px-10 py-3 font-mono text-[10px] tracking-[0.4em] text-neon-cyan uppercase transition-all duration-300"
                  >
                    <span className="absolute inset-0 rounded border border-neon-cyan/40 bg-neon-cyan/5 group-hover:bg-neon-cyan/15 group-hover:border-neon-cyan group-hover:shadow-[0_0_20px_rgba(0,255,255,0.2)]" />
                    <span className="relative z-10 flex items-center gap-3">
                      [ Start Journey ]
                    </span>
                  </button>
                  <p className="animate-pulse text-[9px] tracking-[0.2em] text-text-muted">
                    PRESS ENTER TO CONTINUE
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default memo(OpeningSequence)
