import { memo, type RefObject } from 'react'

export interface ChapterOverlayRefs {
  panel: RefObject<HTMLDivElement | null>
  vignette: RefObject<HTMLDivElement | null>
  content: RefObject<HTMLDivElement | null>
  num: RefObject<HTMLSpanElement | null>
  title: RefObject<HTMLHeadingElement | null>
  tagline: RefObject<HTMLParagraphElement | null>
}

export function resolveChapterOverlay(refs: ChapterOverlayRefs) {
  return {
    panel: refs.panel.current,
    vignette: refs.vignette.current,
    content: refs.content.current,
    num: refs.num.current,
    title: refs.title.current,
    tagline: refs.tagline.current,
  }
}

function ChapterOverlay({ refs }: { refs: ChapterOverlayRefs }) {
  return (
    <div
      ref={refs.panel}
      className="chapter-overlay pointer-events-none fixed inset-0 z-[200] flex items-center justify-center opacity-0"
      aria-hidden
    >
      <div ref={refs.vignette} className="chapter-vignette absolute inset-0 opacity-0" />

      <div
        ref={refs.content}
        className="relative z-10 px-6 text-center"
        style={{ opacity: 0 }}
      >
        <span
          ref={refs.num}
          className="chapter-glow mb-3 block font-mono text-xs tracking-[0.45em] text-neon-cyan uppercase"
        >
          01
        </span>
        <p className="mb-2 font-mono text-[10px] tracking-[0.35em] text-text-muted uppercase">
          Chapter
        </p>
        <h2
          ref={refs.title}
          className="chapter-glow font-display text-3xl font-black tracking-wide text-text-primary md:text-5xl"
        >
          Prologue
        </h2>
        <p
          ref={refs.tagline}
          className="mt-3 font-mono text-sm tracking-widest text-neon-cyan-dim uppercase md:text-base"
        >
          Your Life. Playable.
        </p>
        <div className="mx-auto mt-6 h-px w-28 bg-gradient-to-r from-transparent via-neon-cyan to-transparent" />
      </div>
    </div>
  )
}

export default memo(ChapterOverlay)
