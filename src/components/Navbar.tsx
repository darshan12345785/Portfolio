import { memo, useState, type MouseEvent } from 'react'
import { navLinks, profile } from '../data/portfolio'
import { useStoryActions } from '../context/StoryContext'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { navigate, recruiterMode, setRecruiterMode } = useStoryActions()

  function handleNavClick(e: MouseEvent<HTMLAnchorElement>, href: string) {
    e.preventDefault()
    navigate(href.replace('#', ''))
    setIsOpen(false)
  }

  return (
    <nav className="fixed top-0 right-0 left-0 z-50 border-b border-cyber-border/60 bg-cyber-bg/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="font-display text-sm font-bold tracking-widest text-neon-cyan md:text-base"
        >
          {profile.tagline}
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="font-mono text-xs tracking-wider text-text-muted uppercase transition-colors duration-200 hover:text-neon-cyan"
            >
              {link.label}
            </a>
          ))}

          {/* Recruiter Mode Toggle */}
          <button
            onClick={() => setRecruiterMode(!recruiterMode)}
            className={`cursor-pointer rounded border px-3 py-1.5 font-mono text-[10px] tracking-widest uppercase transition-all duration-200 ${
              recruiterMode
                ? 'border-green-500 bg-green-500/15 text-green-400 shadow-[0_0_10px_rgba(34,197,94,0.2)]'
                : 'border-cyber-border bg-cyber-panel/60 text-text-muted hover:border-neon-cyan/40 hover:text-neon-cyan'
            }`}
          >
            Recruiter Mode: {recruiterMode ? 'ON' : 'OFF'} <span className="opacity-65 text-[8px] ml-1">(R)</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex flex-col gap-1.5 p-2 md:hidden"
          aria-label="Toggle menu"
        >
          <span
            className={`block h-0.5 w-6 bg-neon-cyan transition-transform duration-200 ${isOpen ? 'translate-y-2 rotate-45' : ''}`}
          />
          <span
            className={`block h-0.5 w-6 bg-neon-cyan transition-opacity duration-200 ${isOpen ? 'opacity-0' : ''}`}
          />
          <span
            className={`block h-0.5 w-6 bg-neon-cyan transition-transform duration-200 ${isOpen ? '-translate-y-2 -rotate-45' : ''}`}
          />
        </button>
      </div>

      {isOpen && (
        <div className="overflow-hidden border-t border-cyber-border/60 bg-cyber-surface md:hidden">
          <div className="flex flex-col gap-1 px-4 py-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="rounded px-3 py-3 font-mono text-sm tracking-wider text-text-muted uppercase transition-colors duration-200 hover:bg-cyber-panel hover:text-neon-cyan"
              >
                {link.label}
              </a>
            ))}

            <button
              onClick={() => {
                setRecruiterMode(!recruiterMode)
                setIsOpen(false)
              }}
              className={`mt-2 cursor-pointer w-full text-center rounded border py-3 font-mono text-xs tracking-widest uppercase transition-all duration-200 ${
                recruiterMode
                  ? 'border-green-500 bg-green-500/15 text-green-400 shadow-[0_0_10px_rgba(34,197,94,0.15)]'
                  : 'border-cyber-border bg-cyber-panel/60 text-text-muted'
              }`}
            >
              Recruiter Mode: {recruiterMode ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}

export default memo(Navbar)
