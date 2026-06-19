import { memo } from 'react'
import { achievements } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const rarityColors = {
  Common: 'border-text-muted/40 text-text-muted',
  Rare: 'border-blue-400/40 text-blue-400',
  Epic: 'border-neon-purple/40 text-neon-purple',
  Legendary: 'border-yellow-400/40 text-yellow-400',
}

const rarityGlow = {
  Common: '',
  Rare: 'hover:shadow-blue-400/10',
  Epic: 'hover:shadow-neon-purple/10',
  Legendary: 'hover:shadow-yellow-400/20',
}

function Achievements() {
  const unlocked = achievements.filter((a) => a.unlocked).length

  return (
    <section
      id="achievements"
      className="relative bg-cyber-surface/50 px-4 py-24 md:px-8 md:py-32"
    >
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative mx-auto max-w-5xl">
        <SectionHeading
          label="trophies"
          title="Achievements"
          subtitle={`${unlocked} / ${achievements.length} trophies unlocked`}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((achievement) => (
            <div
              key={achievement.id}
              className={`relative rounded-lg border bg-cyber-panel/80 p-5 text-center backdrop-blur-sm transition-transform duration-200 hover:scale-[1.02] ${
                achievement.unlocked
                  ? `border-cyber-border ${rarityGlow[achievement.rarity]} hover:shadow-lg`
                  : 'border-cyber-border/50 opacity-40 grayscale'
              }`}
            >
              {achievement.unlocked && (
                <div className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-neon-cyan font-mono text-[8px] text-cyber-bg">
                  ✓
                </div>
              )}

              <div className="mb-3 text-4xl">{achievement.unlocked ? achievement.icon : '🔒'}</div>
              <h3 className="font-display text-sm font-semibold text-text-primary">
                {achievement.title}
              </h3>
              <p className="mt-1 text-xs text-text-muted">{achievement.description}</p>
              <span
                className={`mt-3 inline-block rounded border px-2 py-0.5 font-mono text-[9px] tracking-wider uppercase ${rarityColors[achievement.rarity]}`}
              >
                {achievement.rarity}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default memo(Achievements)
