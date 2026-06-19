import { memo, useState } from 'react'
import { projects, type Project } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import LevelCard from './LevelCard'
import MissionIntelPanel from './MissionIntelPanel'

function Projects() {
  const cleared = projects.filter((p) => p.status === 'Completed').length
  const active = projects.filter((p) => p.status === 'In Progress').length
  const locked = projects.filter((p) => p.status === 'Locked').length
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)

  return (
    <section id="levels" className="relative overflow-hidden px-4 py-24 md:px-8 md:py-32">
      <div className="absolute inset-0 grid-bg opacity-15" />
      <div className="absolute top-0 left-1/2 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-neon-cyan/30 to-transparent" />

      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="level_select"
          title="Project Levels"
          subtitle="Select a level to explore — cleared, active, or locked."
        />

        <div className="section-reveal mb-10 flex flex-wrap items-center justify-center gap-4 rounded-lg border border-cyber-border bg-cyber-panel/60 px-6 py-4 backdrop-blur-sm md:gap-8">
          <div className="text-center">
            <p className="font-mono text-[10px] tracking-widest text-text-muted uppercase">
              Cleared
            </p>
            <p className="font-display text-2xl font-bold text-neon-cyan">{cleared}</p>
          </div>
          <div className="hidden h-8 w-px bg-cyber-border sm:block" />
          <div className="text-center">
            <p className="font-mono text-[10px] tracking-widest text-text-muted uppercase">
              Active
            </p>
            <p className="font-display text-2xl font-bold text-yellow-400">{active}</p>
          </div>
          <div className="hidden h-8 w-px bg-cyber-border sm:block" />
          <div className="text-center">
            <p className="font-mono text-[10px] tracking-widest text-text-muted uppercase">
              Locked
            </p>
            <p className="font-display text-2xl font-bold text-text-muted">{locked}</p>
          </div>
          <div className="hidden h-8 w-px bg-cyber-border sm:block" />
          <div className="text-center">
            <p className="font-mono text-[10px] tracking-widest text-text-muted uppercase">
              Total XP
            </p>
            <p className="font-display text-2xl font-bold text-neon-purple">
              {cleared * 1000 + active * 500}
            </p>
          </div>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <LevelCard
              key={project.id}
              project={project}
              onOpen={project.status !== 'Locked' ? () => setSelectedProject(project) : undefined}
            />
          ))}
        </div>
      </div>

      <MissionIntelPanel project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}

export default memo(Projects)
