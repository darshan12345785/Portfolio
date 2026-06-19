import { memo } from 'react'
import { useStoryActions } from '../context/StoryContext'

function StartButton() {
  const { playStart } = useStoryActions()

  return (
    <button
      type="button"
      onClick={playStart}
      className="start-btn group relative inline-flex items-center gap-3 px-10 py-4 font-mono text-sm tracking-[0.25em] text-neon-cyan uppercase"
    >
      <span className="start-btn-glow absolute inset-0 rounded-sm" />
      <span className="start-btn-ring absolute inset-0 rounded-sm" />
      <span className="start-btn-bg absolute inset-0 rounded-sm border border-neon-cyan/60 bg-neon-cyan/10 backdrop-blur-sm transition-colors duration-300" />
      <span className="start-btn-shine absolute inset-0 overflow-hidden rounded-sm">
        <span className="start-btn-shine-bar absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-neon-cyan/25 to-transparent" />
      </span>

      <span className="relative flex items-center gap-3 transition-transform duration-300 group-hover:translate-x-0.5">
        <span className="text-lg transition-transform duration-300 group-hover:scale-110">▶</span>
        Start
      </span>
    </button>
  )
}

export default memo(StartButton)
