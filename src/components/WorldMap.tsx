import { useStoryActions } from '../context/StoryContext'

interface MapNode {
  label: string
  target: string
  index: number
}

const ROADMAP_NODES: MapNode[] = [
  { label: 'START', target: 'home', index: 0 },
  { label: 'School', target: 'journey', index: 1 },
  { label: 'Engineering', target: 'skills', index: 2 },
  { label: 'Projects', target: 'levels', index: 3 },
  { label: 'Leadership', target: 'achievements', index: 5 },
  { label: 'Certificates', target: 'certificates', index: 4 },
  { label: 'Software Engineer', target: 'complete', index: 7 },
]

export default function WorldMap() {
  const { activeIndex, activeChapter, navigate, recruiterMode } = useStoryActions()

  if (recruiterMode) return null

  return (
    <div className="fixed left-6 top-1/2 z-[80] hidden -translate-y-1/2 flex-col items-center lg:flex">
      <div className="relative flex flex-col items-center">
        {/* Pinned background line */}
        <div className="absolute top-2 bottom-2 w-[2px] bg-cyber-border/85" />

        {/* Animated fill line */}
        {/* We can compute the percentage progress along the map nodes.
            We have 7 nodes, so 6 segments.
            Let's calculate how many nodes are completed.
        */}
        <div className="absolute top-2 left-1/2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-neon-cyan via-neon-cyan/80 to-transparent transition-all duration-500"
             style={{
               height: `${Math.min(100, Math.max(0, (ROADMAP_NODES.filter(n => activeIndex >= n.index).length - 1) / (ROADMAP_NODES.length - 1) * 100))}%`
             }}
        />

        <div className="flex flex-col items-center gap-12">
          {ROADMAP_NODES.map((node) => {
            const isCurrent = activeChapter.id === node.target
            const isCompleted = activeIndex >= node.index

            return (
              <div key={node.target} className="group relative flex items-center justify-center">
                {/* Tooltip Label */}
                <span className="absolute left-8 origin-left translate-x-2 rounded border border-cyber-border bg-cyber-panel/95 px-2.5 py-1 font-mono text-[9px] tracking-wider text-text-primary uppercase opacity-0 shadow-lg backdrop-blur-sm transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100">
                  {node.label}
                  {isCurrent && <span className="ml-1.5 text-neon-magenta text-[8px] animate-pulse">(Active)</span>}
                </span>

                {/* Node Dot button */}
                <button
                  onClick={() => navigate(node.target)}
                  className="relative z-10 flex h-4 w-4 items-center justify-center rounded-full bg-cyber-bg transition-transform duration-200 hover:scale-125 focus:outline-none"
                  aria-label={`Scroll to ${node.label}`}
                >
                  {/* Outer pulsing ring for current node */}
                  {isCurrent && (
                    <span className="absolute h-7 w-7 animate-ping rounded-full border border-neon-cyan/40 bg-neon-cyan/5 opacity-75" />
                  )}
                  {isCurrent && (
                    <span className="absolute h-5 w-5 rounded-full border border-neon-cyan/60 bg-neon-cyan/10" />
                  )}

                  {/* Core Dot */}
                  <div
                    className={`h-2.5 w-2.5 rounded-full transition-all duration-300 ${
                      isCurrent
                        ? 'bg-neon-cyan shadow-[0_0_10px_var(--color-neon-cyan)]'
                        : isCompleted
                          ? 'bg-neon-cyan/70 shadow-[0_0_6px_rgba(0,240,255,0.4)]'
                          : 'bg-cyber-border border border-cyber-border hover:bg-text-muted/40'
                    }`}
                  />
                </button>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
