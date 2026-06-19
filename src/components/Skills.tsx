import { memo } from 'react'
import { skills } from '../data/portfolio'
import SectionHeading from './SectionHeading'

const categories = [...new Set(skills.map((s) => s.category))]

function XPBar({ name, level }: { name: string; level: number }) {
  return (
    <div className="group">
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-sm text-text-primary">{name}</span>
        <span className="font-mono text-xs text-neon-cyan">{level} XP</span>
      </div>
      <div className="relative h-3 overflow-hidden rounded-sm border border-cyber-border bg-cyber-bg">
        <div
          className="relative h-full rounded-sm bg-gradient-to-r from-neon-cyan-dim to-neon-cyan"
          style={{ width: `${level}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
        </div>
        <div className="absolute inset-0 flex">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="flex-1 border-r border-cyber-bg/50 last:border-r-0" />
          ))}
        </div>
      </div>
    </div>
  )
}

function Skills() {
  return (
    <section id="skills" className="relative bg-cyber-surface/50 px-4 py-24 md:px-8 md:py-32">
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="relative mx-auto max-w-4xl">
        <SectionHeading
          label="stats"
          title="Skill Tree"
          subtitle="XP earned through countless quests, bugs squashed, and features shipped."
        />

        <div className="space-y-10">
          {categories.map((category) => (
            <div key={category}>
              <h3 className="mb-5 flex items-center gap-3 font-display text-sm font-semibold tracking-widest text-neon-cyan uppercase">
                <span className="h-px flex-1 bg-neon-cyan/20" />
                {category}
                <span className="h-px flex-1 bg-neon-cyan/20" />
              </h3>
              <div className="space-y-5">
                {skills
                  .filter((s) => s.category === category)
                  .map((skill) => (
                    <XPBar key={skill.name} name={skill.name} level={skill.level} />
                  ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default memo(Skills)
