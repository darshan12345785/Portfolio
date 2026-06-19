import { memo } from 'react'

const PARTICLE_COUNT = 22

const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 5) % 95}%`,
  top: `${(i * 27 + 13) % 90}%`,
  size: (i % 2) + 1,
  delay: `${(i % 6) * 0.7}s`,
  duration: `${3 + (i % 4)}s`,
}))

function HeroBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-cyber-bg" />
      <div className="horizon-grid absolute inset-0" />
      <div className="absolute inset-0 grid-bg opacity-20" />

      <div className="hero-orb hero-orb-cyan absolute top-0 left-1/2 h-[60vh] w-[80vw] -translate-x-1/2 rounded-full" />
      <div className="hero-orb hero-orb-purple absolute bottom-0 left-0 h-96 w-96 rounded-full blur-3xl" />
      <div className="hero-orb hero-orb-cyan-sm absolute top-1/3 right-0 h-80 w-80 rounded-full blur-3xl" />

      {particles.map((p) => (
        <span
          key={p.id}
          className="hero-particle absolute rounded-full bg-neon-cyan"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}

      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-neon-cyan/20 to-transparent" />
      <div className="scanlines absolute inset-0" />

      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,var(--color-cyber-bg)_100%)]" />
    </div>
  )
}

export default memo(HeroBackground)
