import { memo } from 'react'

interface SectionHeadingProps {
  label: string
  title: string
  subtitle?: string
}

function SectionHeading({ label, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="section-reveal mb-12 text-center md:mb-16">
      <span className="mb-3 inline-block font-mono text-xs tracking-[0.3em] text-neon-cyan uppercase">
        // {label}
      </span>
      <h2 className="font-display text-3xl font-bold tracking-wide text-text-primary md:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-xl text-sm text-text-muted md:text-base">
          {subtitle}
        </p>
      )}
      <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-neon-cyan to-transparent" />
    </div>
  )
}

export default memo(SectionHeading)
