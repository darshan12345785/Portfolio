import { memo, type MouseEvent } from 'react'
import type { Project } from '../data/portfolio'

const difficultyConfig = {
  Easy: {
    label: 'Easy',
    color: 'text-green-400',
    border: 'border-green-400/40',
    bar: 'from-green-500 to-green-300',
    xp: 500,
  },
  Medium: {
    label: 'Medium',
    color: 'text-yellow-400',
    border: 'border-yellow-400/40',
    bar: 'from-yellow-500 to-yellow-300',
    xp: 1000,
  },
  Hard: {
    label: 'Hard',
    color: 'text-orange-400',
    border: 'border-orange-400/40',
    bar: 'from-orange-500 to-orange-300',
    xp: 2000,
  },
  Boss: {
    label: 'Boss',
    color: 'text-neon-magenta',
    border: 'border-neon-magenta/40',
    bar: 'from-neon-magenta to-neon-purple',
    xp: 5000,
  },
}

const statusConfig = {
  Completed: {
    badge: 'Cleared',
    badgeClass: 'bg-neon-cyan/15 text-neon-cyan border-neon-cyan/40',
    stars: 3,
    action: 'Replay',
    actionClass: 'border-neon-cyan/50 text-neon-cyan hover:bg-neon-cyan/15',
    locked: false,
  },
  'In Progress': {
    badge: 'Active',
    badgeClass: 'bg-yellow-400/15 text-yellow-400 border-yellow-400/40',
    stars: 0,
    action: 'Continue',
    actionClass: 'border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/15',
    locked: false,
  },
  Locked: {
    badge: 'Locked',
    badgeClass: 'bg-text-muted/10 text-text-muted border-text-muted/30',
    stars: 0,
    action: 'Locked',
    actionClass: 'border-cyber-border text-text-muted cursor-not-allowed',
    locked: true,
  },
}

interface LevelCardProps {
  project: Project
  onOpen?: () => void
}

const LevelCard = memo(function LevelCard({ project, onOpen }: LevelCardProps) {
  const diff = difficultyConfig[project.difficulty]
  const status = statusConfig[project.status]
  const levelNum = String(project.id).padStart(2, '0')
  const playHref = project.link || project.github
  const showSource = project.github && project.link
  const isClickable = !status.locked

  function handleCardClick() {
    if (isClickable && onOpen) onOpen()
  }

  function handleActionClick(e: MouseEvent) {
    e.stopPropagation()
  }

  return (
    <article
      className={`level-card-enter level-card group relative transition-[transform,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-[0_8px_32px_rgba(0,240,255,0.12)] ${status.locked ? 'opacity-70' : 'cursor-pointer'} ${isClickable ? 'mission-card-trigger' : ''}`}
      onClick={isClickable ? handleCardClick : undefined}
    >
      <div
        className={`relative overflow-hidden rounded-lg border bg-cyber-panel/90 backdrop-blur-md transition-[border-color,box-shadow] duration-300 ${
          status.locked
            ? 'border-cyber-border'
            : 'border-cyber-border hover:border-neon-cyan/50 hover:shadow-[inset_0_0_24px_rgba(0,240,255,0.06)]'
        }`}
      >
        <span className="level-corner level-corner-tl" />
        <span className="level-corner level-corner-tr" />
        <span className="level-corner level-corner-bl" />
        <span className="level-corner level-corner-br" />

        <div
          className={`relative flex h-28 items-center justify-center overflow-hidden border-b border-cyber-border bg-gradient-to-br from-cyber-bg to-cyber-surface ${
            status.locked ? 'grayscale' : ''
          }`}
        >
          <div className="absolute inset-0 grid-bg opacity-40" />
          <div
            className={`absolute inset-0 bg-gradient-to-t from-cyber-panel via-transparent to-transparent`}
          />

          <span className="absolute top-3 left-3 font-display text-4xl font-black text-neon-cyan/20">
            {levelNum}
          </span>

          <span
            className={`relative rounded border px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase ${diff.border} ${diff.color} absolute top-3 right-3 bg-cyber-bg/80`}
          >
            {diff.label}
          </span>

          <div className="relative text-center">
            {status.locked ? (
              <span className="text-4xl opacity-50">🔒</span>
            ) : (
              <span className="font-display text-5xl font-black text-neon-cyan/40 transition-colors group-hover:text-neon-cyan/70">
                ▶
              </span>
            )}
          </div>

          {project.difficulty === 'Boss' && !status.locked && (
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-neon-magenta to-transparent" />
          )}
        </div>

        <div className="relative p-5">
          <div className="mb-3 flex items-start justify-between gap-2">
            <div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-neon-cyan uppercase">
                BOSS BATTLE #{levelNum}
              </p>
              <h3 className="mt-1 font-display text-base font-bold text-text-primary">
                {project.title}
              </h3>
            </div>
            <span
              className={`shrink-0 rounded border px-2 py-0.5 font-mono text-[9px] tracking-wider uppercase ${status.badgeClass}`}
            >
              {status.badge}
            </span>
          </div>

          <div className="mt-3 space-y-3 border-t border-cyber-border/40 pt-3">
            <div>
              <span className="font-mono text-[8px] font-bold tracking-[0.2em] text-neon-magenta uppercase block mb-0.5">
                // Challenge
              </span>
              <p className="text-xs leading-relaxed text-text-primary/90">
                {project.challenge}
              </p>
            </div>

            <div>
              <span className="font-mono text-[8px] font-bold tracking-[0.2em] text-neon-cyan uppercase block mb-1">
                // Weapon
              </span>
              <div className="flex flex-wrap gap-1">
                {project.weapon.map((w) => (
                  <span
                    key={w}
                    className="rounded border border-neon-cyan/20 bg-neon-cyan/5 px-1.5 py-0.5 font-mono text-[9px] text-neon-cyan shadow-[inset_0_0_4px_rgba(0,240,255,0.05)]"
                  >
                    {w}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="font-mono text-[8px] font-bold tracking-[0.2em] text-yellow-400 uppercase block mb-0.5">
                // Reward
              </span>
              <p className="text-xs leading-relaxed text-yellow-400 font-semibold">
                🏆 {project.reward}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2" onClick={handleActionClick}>
            {status.locked ? (
              <span
                className={`flex flex-1 items-center justify-center rounded border py-2.5 font-mono text-xs tracking-widest uppercase ${status.actionClass}`}
              >
                🔒 {status.action}
              </span>
            ) : playHref ? (
              <>
                <a
                  href={playHref}
                  target={playHref.startsWith('http') ? '_blank' : undefined}
                  rel={playHref.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className={`flex flex-1 items-center justify-center gap-2 rounded border py-2.5 font-mono text-xs tracking-widest uppercase transition-colors ${status.actionClass}`}
                >
                  {project.status === 'In Progress' ? '▶' : '↺'} {status.action}
                </a>
                {showSource && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded border border-cyber-border px-3 py-2.5 font-mono text-xs text-text-muted transition-colors hover:border-neon-cyan/40 hover:text-neon-cyan"
                    title="View source"
                  >
                    {'</>'}
                  </a>
                )}
              </>
            ) : null}
          </div>
        </div>

        {status.locked && (
          <div className="absolute inset-0 flex items-center justify-center bg-cyber-bg/40 backdrop-blur-[1px]">
            <span className="font-mono text-xs tracking-widest text-text-muted uppercase">
              Complete previous levels
            </span>
          </div>
        )}
      </div>
    </article>
  )
})

export default LevelCard
