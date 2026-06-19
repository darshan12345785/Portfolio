import { memo, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const achievements = [
  'Computer Science Graduate',
  'AI & Machine Learning Projects',
  'Leadership Experience',
  'Industry Certifications',
  'Continuous Learning',
]

function FinalBossScreen() {
  const [visibleItems, setVisibleItems] = useState<number>(0)

  useEffect(() => {
    const timer = setTimeout(() => setVisibleItems(1), 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (visibleItems >= 1 && visibleItems < achievements.length + 3) {
      const timer = setTimeout(() => {
        setVisibleItems(prev => prev + 1)
      }, 800)
      return () => clearTimeout(timer)
    }
  }, [visibleItems])

  const handleHireMe = () => {
    const subject = encodeURIComponent('Interview Opportunity for Darshan Alva')
    window.location.href = `mailto:hello@darshan.dev?subject=${subject}`
  }

  const handleContactMe = () => {
    const el = document.getElementById('contact')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen w-full flex flex-col items-center justify-center bg-black px-4 py-20 font-mono text-center overflow-hidden">
      {/* Background Particles/Glow */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-neon-cyan/5 blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        <AnimatePresence>
          {visibleItems >= 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="mb-12"
            >
              <h1 className="text-4xl md:text-6xl font-black tracking-[0.2em] text-text-primary uppercase drop-shadow-[0_0_20px_rgba(255,255,255,0.3)]">
                Mission Complete
              </h1>
              <div className="mt-4 inline-flex items-center gap-4 border border-neon-cyan/40 bg-neon-cyan/10 px-6 py-2">
                <span className="text-neon-cyan tracking-[0.3em] font-bold text-xs md:text-sm uppercase">
                  Software Engineer Unlocked
                </span>
              </div>
            </motion.div>
          )}

          {visibleItems >= 2 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-12 text-sm md:text-base tracking-[0.4em] text-neon-cyan uppercase"
            >
              Player: Darshan Alva
            </motion.p>
          )}

          <div className="mb-16 space-y-4">
            {visibleItems >= 3 && (
              <motion.h3 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mb-6 text-[10px] tracking-[0.5em] text-text-muted uppercase"
              >
                Journey Completed:
              </motion.h3>
            )}
            
            <div className="space-y-3">
              {achievements.map((text, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ 
                    opacity: visibleItems >= i + 4 ? 1 : 0,
                    x: visibleItems >= i + 4 ? 0 : -20
                  }}
                  className="flex items-center justify-center gap-3"
                >
                  <span className="text-neon-cyan">✓</span>
                  <span className="text-xs md:text-sm tracking-widest text-text-primary/90">{text}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {visibleItems >= achievements.length + 3 && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center gap-8"
            >
              <div className="text-center">
                <p className="text-[10px] tracking-[0.4em] text-text-muted uppercase mb-2">Status:</p>
                <p className="text-lg md:text-xl font-bold tracking-[0.2em] text-neon-cyan glow-text animate-pulse">
                  Ready For The Next Quest
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-4 mt-8">
                <button
                  onClick={() => window.open('/resume.pdf', '_blank')}
                  className="game-btn px-8"
                >
                  <span className="game-btn-label">Download Resume</span>
                </button>
                
                <button
                  onClick={handleContactMe}
                  className="game-btn px-8"
                >
                  <span className="game-btn-label">Contact Me</span>
                </button>

                <button
                  onClick={handleHireMe}
                  className="game-btn-primary px-8"
                >
                  <span className="game-btn-label">Hire Me</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default memo(FinalBossScreen)
