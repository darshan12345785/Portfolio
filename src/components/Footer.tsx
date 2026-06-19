import { memo } from 'react'
import { profile } from '../data/portfolio'

function Footer() {
  return (
    <footer className="border-t border-cyber-border bg-cyber-bg px-4 py-8 text-center md:px-8">
      <p className="font-display text-sm tracking-widest text-neon-cyan">
        {profile.tagline}
      </p>
      <p className="mt-2 font-mono text-xs text-text-muted">
        Built with React · Vite · Tailwind · GSAP · Lenis
      </p>
      <p className="mt-1 font-mono text-[10px] text-text-muted/60">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  )
}

export default memo(Footer)
