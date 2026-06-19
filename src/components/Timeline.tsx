import { memo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { timeline } from '../data/portfolio'
import SectionHeading from './SectionHeading'
import QuestLog from './QuestLog'

function Timeline() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  function handleToggle(index: number) {
    setExpandedIndex((prev) => (prev === index ? null : index))
  }

  return (
    <section id="journey" className="relative px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          label="save_file"
          title="Campaign Journey"
          subtitle="Every checkpoint shapes the player. View active campaign objectives and checkpoints."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Active Quest Log Board */}
          <div className="lg:col-span-5 lg:sticky lg:top-24 h-fit">
            <QuestLog />
          </div>

          {/* Timeline Checkpoints */}
          <div className="relative lg:col-span-7">
            <div className="absolute top-0 bottom-0 left-6 w-px bg-gradient-to-b from-neon-cyan via-neon-cyan/30 to-transparent" />

            {timeline.map((event, index) => {
              const isExpanded = expandedIndex === index
              const archive = event.archive

              return (
                <div
                  key={`${event.year}-${event.title}`}
                  className="timeline-entry relative mb-12 flex items-start gap-6 md:mb-16"
                >
                  <div
                    className={`absolute left-6 z-10 flex h-3 w-3 -translate-x-1/2 items-center justify-center rounded-full border-2 bg-cyber-bg ${
                      event.future
                        ? 'border-neon-magenta shadow-[0_0_10px_var(--color-neon-magenta)]'
                        : 'border-neon-cyan'
                    }`}
                  >
                    <div
                      className={`h-1.5 w-1.5 rounded-full ${
                        event.future ? 'animate-pulse bg-neon-magenta' : 'bg-neon-cyan'
                      }`}
                    />
                  </div>

                  <div className="ml-12 w-full">
                    {/* Main Card */}
                    <div
                      className={`glow-box rounded-lg border bg-cyber-panel/80 backdrop-blur-sm transition-all duration-300 cursor-pointer ${
                        isExpanded
                          ? event.future
                            ? 'border-neon-magenta/60 shadow-[0_0_20px_rgba(255,0,170,0.15)]'
                            : 'border-neon-cyan/60 shadow-[0_0_20px_rgba(0,240,255,0.15)]'
                          : event.future
                            ? 'border-neon-magenta/30 hover:border-neon-magenta/50'
                            : 'border-cyber-border hover:border-neon-cyan/30'
                      }`}
                      onClick={() => handleToggle(index)}
                    >
                      {/* Card Header */}
                      <div className="p-6">
                        <div className="mb-3 flex items-center gap-3">
                          <span className="text-2xl">{event.icon}</span>
                          <span
                            className={`font-display text-sm font-bold tracking-wider ${
                              event.future ? 'text-neon-magenta' : 'text-neon-cyan'
                            }`}
                          >
                            {event.year}
                          </span>
                          {event.future && (
                            <span className="rounded border border-neon-magenta/40 px-2 py-0.5 font-mono text-[9px] tracking-wider text-neon-magenta uppercase">
                              Locked In
                            </span>
                          )}
                        </div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <h3 className="font-display text-lg font-semibold text-text-primary">
                              {event.title}
                            </h3>
                            <p className="mt-2 text-sm leading-relaxed text-text-muted">
                              {event.description}
                            </p>
                          </div>
                          {/* Expand indicator */}
                          <motion.span
                            animate={{ rotate: isExpanded ? 180 : 0 }}
                            transition={{ duration: 0.3, ease: 'easeInOut' }}
                            className={`mt-1 shrink-0 font-mono text-xs transition-colors duration-200 ${
                              isExpanded
                                ? event.future ? 'text-neon-magenta' : 'text-neon-cyan'
                                : 'text-text-muted'
                            }`}
                          >
                            ▼
                          </motion.span>
                        </div>
                      </div>

                      {/* Expandable Archive */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            key="archive"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{
                              height: { duration: 0.4, ease: [0.22, 1, 0.36, 1] },
                              opacity: { duration: 0.3, ease: 'easeInOut' },
                            }}
                            className="overflow-hidden"
                          >
                            {/* Divider */}
                            <div className="mx-6 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />

                            {/* Archive Content */}
                            <motion.div
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: 8 }}
                              transition={{ duration: 0.35, delay: 0.1 }}
                              className="p-6 pt-5"
                            >
                              {/* Archive Header */}
                              <div className="mb-5 flex items-center gap-2">
                                <span className="h-px flex-1 bg-neon-cyan/20" />
                                <span className="font-mono text-[9px] font-bold tracking-[0.3em] text-neon-cyan uppercase">
                                  Memory Archive
                                </span>
                                <span className="h-px flex-1 bg-neon-cyan/20" />
                              </div>

                              {/* Institution / Target Role */}
                              {archive.institution && (
                                <ArchiveField label="Institution" value={archive.institution} />
                              )}
                              {archive.specialization && (
                                <ArchiveField label="Specialization" value={archive.specialization} />
                              )}
                              {archive.targetRole && (
                                <ArchiveField label="Target Role" value={archive.targetRole} />
                              )}
                              {archive.mission && (
                                <ArchiveField label="Mission" value={archive.mission} />
                              )}

                              {/* Duration */}
                              {archive.duration && (
                                <ArchiveField label="Duration" value={archive.duration} />
                              )}

                              {/* Highlights */}
                              {archive.highlights.length > 0 && (
                                <div className="mt-4">
                                  <span className="mb-2 block font-mono text-[9px] font-bold tracking-[0.2em] text-neon-cyan-dim uppercase">
                                    Highlights:
                                  </span>
                                  <ul className="space-y-1.5">
                                    {archive.highlights.map((h, i) => (
                                      <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -6 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.15 + i * 0.05 }}
                                        className="flex items-start gap-2 font-mono text-xs text-text-primary/85"
                                      >
                                        <span className="mt-0.5 text-neon-cyan">✓</span>
                                        {h}
                                      </motion.li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {/* Skills Unlocked */}
                              {archive.skills.length > 0 && (
                                <div className="mt-4">
                                  <span className="mb-2 block font-mono text-[9px] font-bold tracking-[0.2em] text-neon-cyan-dim uppercase">
                                    Skills Unlocked:
                                  </span>
                                  <div className="flex flex-wrap gap-1.5">
                                    {archive.skills.map((skill, i) => (
                                      <motion.span
                                        key={skill}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ delay: 0.2 + i * 0.04 }}
                                        className="rounded border border-neon-cyan/25 bg-neon-cyan/5 px-2 py-0.5 font-mono text-[10px] text-neon-cyan"
                                      >
                                        {skill}
                                      </motion.span>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Current Loadout (Future item) */}
                              {archive.currentLoadout && archive.currentLoadout.length > 0 && (
                                <div className="mt-4">
                                  <span className="mb-2 block font-mono text-[9px] font-bold tracking-[0.2em] text-neon-cyan-dim uppercase">
                                    Current Loadout:
                                  </span>
                                  <ul className="space-y-1.5">
                                    {archive.currentLoadout.map((item, i) => (
                                      <motion.li
                                        key={i}
                                        initial={{ opacity: 0, x: -6 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.15 + i * 0.05 }}
                                        className="flex items-start gap-2 font-mono text-xs text-text-primary/85"
                                      >
                                        <span className="mt-0.5 text-neon-cyan">✓</span>
                                        {item}
                                      </motion.li>
                                    ))}
                                  </ul>
                                </div>
                              )}

                              {/* Status (Future item) */}
                              {archive.status && (
                                <div className="mt-5 text-center">
                                  <span className="inline-block rounded border border-neon-magenta/40 bg-neon-magenta/5 px-4 py-1.5 font-mono text-[10px] font-bold tracking-[0.25em] text-neon-magenta uppercase animate-pulse">
                                    {archive.status}
                                  </span>
                                </div>
                              )}

                              {/* Achievement Earned */}
                              <div className="mt-5 rounded border border-yellow-400/20 bg-yellow-400/5 px-4 py-3 text-center">
                                <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-yellow-400/60 uppercase block mb-1">
                                  {archive.status ? 'Final Achievement:' : 'Achievement Earned:'}
                                </span>
                                <span className="font-mono text-sm font-bold text-yellow-400">
                                  🏆 {archive.achievement}
                                </span>
                              </div>
                            </motion.div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

function ArchiveField({ label, value }: { label: string; value: string }) {
  return (
    <div className="mb-3 flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-2">
      <span className="font-mono text-[9px] font-bold tracking-[0.2em] text-neon-cyan-dim uppercase shrink-0">
        {label}:
      </span>
      <span className="font-mono text-xs text-text-primary/90">{value}</span>
    </div>
  )
}

export default memo(Timeline)
