import { useEffect, useCallback, type MouseEvent } from 'react'
import { motion, AnimatePresence, type Variants } from 'framer-motion'
import type { Project } from '../data/portfolio'

interface MissionIntelPanelProps {
  project: Project | null
  onClose: () => void
}

const difficultyConfig: Record<string, { color: string; border: string }> = {
  Easy: { color: 'text-green-400', border: 'border-green-400/40' },
  Medium: { color: 'text-yellow-400', border: 'border-yellow-400/40' },
  Hard: { color: 'text-orange-400', border: 'border-orange-400/40' },
  Boss: { color: 'text-neon-magenta', border: 'border-neon-magenta/40' },
}

const statusLabels: Record<string, { label: string; cls: string }> = {
  Completed: { label: 'CLEARED', cls: 'text-neon-cyan border-neon-cyan/40 bg-neon-cyan/10' },
  'In Progress': { label: 'ACTIVE', cls: 'text-yellow-400 border-yellow-400/40 bg-yellow-400/10' },
  Locked: { label: 'LOCKED', cls: 'text-text-muted border-cyber-border bg-text-muted/10' },
}

function StatBar({ label, value, color }: { label: string; value: number; color: string }) {
  return (
    <div>
      <div className="mb-1 flex items-center justify-between">
        <span className="font-mono text-[9px] tracking-[0.15em] text-text-muted uppercase">
          {label}
        </span>
        <span className={`font-mono text-[10px] font-bold ${color}`}>{value}/10</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-cyber-border">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${value * 10}%` }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className={`h-full rounded-full ${color === 'text-neon-magenta' ? 'bg-neon-magenta' : color === 'text-orange-400' ? 'bg-orange-400' : 'bg-neon-cyan'}`}
        />
      </div>
    </div>
  )
}

const sectionVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export default function MissionIntelPanel({ project, onClose }: MissionIntelPanelProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    },
    [onClose],
  )

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [handleKeyDown])

  function handleBackdropClick(e: MouseEvent<HTMLDivElement>) {
    if (e.target === e.currentTarget) onClose()
  }

  const diff = project ? difficultyConfig[project.difficulty] : null
  const status = project ? statusLabels[project.status] : null
  const levelNum = project ? String(project.id).padStart(2, '0') : '00'

  return (
    <AnimatePresence>
      {project && diff && status && (
        <motion.div
          key="mi-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-cyber-bg/80 backdrop-blur-md p-4 md:p-8"
          onClick={handleBackdropClick}
        >
          {/* Scanning line */}
          <motion.div
            key="mi-scan"
            initial={{ top: '0%', opacity: 1 }}
            animate={{ top: '100%', opacity: [1, 1, 0] }}
            transition={{ duration: 0.7, ease: 'linear' }}
            className="mission-scan-line pointer-events-none absolute left-0 h-px w-full bg-gradient-to-r from-transparent via-neon-cyan to-transparent"
            style={{ zIndex: 301 }}
          />

          {/* Panel */}
          <motion.div
            key="mi-panel"
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 10 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="mission-panel relative flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-lg border border-neon-cyan/30 bg-cyber-panel/95 shadow-[0_0_40px_rgba(0,240,255,0.12),inset_0_0_30px_rgba(0,240,255,0.03)] backdrop-blur-xl"
          >
            {/* Corner decorations */}
            <span className="level-corner level-corner-tl" />
            <span className="level-corner level-corner-tr" />
            <span className="level-corner level-corner-bl" />
            <span className="level-corner level-corner-br" />

            {/* Scanlines overlay */}
            <div className="scanlines pointer-events-none absolute inset-0 z-10" />

            {/* ─── Header ─── */}
            <div className="relative shrink-0 border-b border-cyber-border/60 px-6 py-5">
              <div className="absolute inset-0 bg-gradient-to-b from-neon-cyan/[0.03] to-transparent" />

              <div className="relative flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="mb-2 flex items-center gap-3 flex-wrap">
                    <span className="font-mono text-[10px] tracking-[0.3em] text-neon-cyan-dim uppercase">
                      Mission File #{levelNum}
                    </span>
                    <span className={`rounded border px-2 py-0.5 font-mono text-[9px] tracking-widest uppercase ${diff.border} ${diff.color}`}>
                      {project.difficulty}
                    </span>
                    <span className={`rounded border px-2 py-0.5 font-mono text-[9px] tracking-widest uppercase ${status.cls}`}>
                      {status.label}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-black tracking-wide text-text-primary md:text-2xl">
                    {project.title}
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="shrink-0 flex h-8 w-8 items-center justify-center rounded border border-cyber-border bg-cyber-bg/60 font-mono text-sm text-text-muted transition-all hover:border-neon-cyan/50 hover:text-neon-cyan"
                  aria-label="Close mission file"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* ─── Scrollable Content ─── */}
            <div className="relative flex-1 overflow-y-auto overscroll-contain px-6 py-5">
              <div className="space-y-6">
                {/* Mission Brief */}
                <motion.div
                  custom={0.3}
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <IntelLabel text="Mission Brief" />
                  <p className="font-mono text-xs leading-relaxed text-text-primary/85">
                    {project.challenge}
                  </p>
                </motion.div>

                {/* Objective */}
                <motion.div
                  custom={0.38}
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <IntelLabel text="Objective" />
                  <p className="font-mono text-xs leading-relaxed text-text-muted">
                    {project.objective}
                  </p>
                </motion.div>

                {/* Tech Stack */}
                <motion.div
                  custom={0.46}
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <IntelLabel text="Tech Stack" />
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.map((t, i) => (
                      <motion.span
                        key={t}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.5 + i * 0.04 }}
                        className="rounded border border-neon-cyan/30 bg-neon-cyan/5 px-2.5 py-1 font-mono text-[10px] tracking-wider text-neon-cyan"
                      >
                        {t}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {/* Features Unlocked */}
                <motion.div
                  custom={0.54}
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <IntelLabel text="Features Unlocked" />
                  <ul className="space-y-1.5">
                    {project.features.map((f, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.58 + i * 0.05 }}
                        className="flex items-start gap-2 font-mono text-xs text-text-primary/85"
                      >
                        <span className="mt-0.5 text-neon-cyan shrink-0">✓</span>
                        {f}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                {/* Obstacles Defeated */}
                <motion.div
                  custom={0.62}
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <IntelLabel text="Obstacles Defeated" />
                  <ul className="space-y-1.5">
                    {project.obstacles.map((o, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.66 + i * 0.05 }}
                        className="flex items-start gap-2 font-mono text-xs text-text-primary/85"
                      >
                        <span className="mt-0.5 text-neon-magenta shrink-0">⚡</span>
                        {o}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>

                {/* Project Stats */}
                <motion.div
                  custom={0.72}
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <IntelLabel text="Project Stats" />
                  <div className="space-y-3 rounded border border-cyber-border bg-cyber-bg/40 p-4">
                    <StatBar
                      label="Difficulty Rating"
                      value={project.stats.difficulty}
                      color={
                        project.stats.difficulty >= 9
                          ? 'text-neon-magenta'
                          : project.stats.difficulty >= 7
                            ? 'text-orange-400'
                            : 'text-neon-cyan'
                      }
                    />
                    <StatBar label="Innovation Rating" value={project.stats.innovation} color="text-neon-cyan" />
                    <StatBar label="Impact Rating" value={project.stats.impact} color="text-neon-cyan" />
                    <div className="flex items-center justify-between border-t border-cyber-border/50 pt-2">
                      <span className="font-mono text-[9px] tracking-[0.15em] text-text-muted uppercase">
                        Completion Status
                      </span>
                      <span className={`rounded border px-2 py-0.5 font-mono text-[9px] tracking-widest uppercase ${status.cls}`}>
                        {status.label}
                      </span>
                    </div>
                  </div>
                </motion.div>

                {/* Mission Reward */}
                <motion.div
                  custom={0.82}
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                >
                  <IntelLabel text="Mission Reward" />
                  <div className="rounded border border-yellow-400/20 bg-yellow-400/5 px-4 py-3">
                    <p className="font-mono text-xs leading-relaxed text-yellow-400 font-semibold">
                      🏆 {project.reward}
                    </p>
                  </div>
                </motion.div>

                {/* XP Gained */}
                <motion.div
                  custom={0.9}
                  variants={sectionVariants}
                  initial="hidden"
                  animate="visible"
                  className="text-center"
                >
                  <div className="inline-flex flex-col items-center gap-1 rounded-lg border border-neon-cyan/20 bg-neon-cyan/[0.03] px-8 py-4">
                    <span className="font-mono text-[9px] tracking-[0.3em] text-neon-cyan-dim uppercase">
                      XP Gained
                    </span>
                    <motion.span
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 1, type: 'spring', stiffness: 200 }}
                      className="font-display text-3xl font-black text-neon-cyan"
                      style={{ textShadow: '0 0 20px rgba(0,240,255,0.5)' }}
                    >
                      {project.xp.toLocaleString()}
                    </motion.span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* ─── Footer Actions ─── */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.35 }}
              className="shrink-0 border-t border-cyber-border/60 px-6 py-4"
            >
              <div className="flex flex-wrap items-center justify-center gap-3">
                {project.github && project.github !== '#' && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="game-btn px-5 !py-2.5 !text-[10px]"
                  >
                    <span className="game-btn-label">View GitHub</span>
                  </a>
                )}
                {project.link && project.link !== '#' && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="game-btn px-5 !py-2.5 !text-[10px]"
                  >
                    <span className="game-btn-label">View Demo</span>
                  </a>
                )}
                <button onClick={onClose} className="game-btn-primary px-5 !py-2.5 !text-[10px]">
                  <span className="game-btn-label">Close File</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function IntelLabel({ text }: { text: string }) {
  return (
    <div className="mb-2 flex items-center gap-2">
      <div className="h-1 w-1 rounded-full bg-neon-cyan" />
      <span className="font-mono text-[9px] font-bold tracking-[0.25em] text-neon-cyan uppercase">
        {text}
      </span>
      <div className="h-px flex-1 bg-neon-cyan/15" />
    </div>
  )
}
