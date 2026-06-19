import { memo } from 'react'
import { certificates } from '../data/portfolio'
import SectionHeading from './SectionHeading'

function CertificateCard({ cert, index }: { cert: any; index: number }) {
  return (
    <div 
      className="section-reveal group relative"
      style={{ animationDelay: `${index * 0.1}s` }}
    >
      {/* Glow Effect Background */}
      <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 opacity-0 blur transition duration-500 group-hover:opacity-100" />
      
      <div className="relative flex h-full flex-col overflow-hidden rounded-xl border border-cyber-border bg-cyber-panel/40 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-neon-cyan/50 hover:bg-cyber-panel/60">
        <div className="mb-4 flex items-start justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyber-bg/50 text-2xl shadow-inner shadow-neon-cyan/10">
            {cert.icon}
          </div>
          <span className="font-mono text-[10px] tracking-widest text-neon-cyan/60 uppercase">
            {cert.year}
          </span>
        </div>

        <h3 className="mb-1 font-display text-lg font-bold text-text-primary group-hover:text-neon-cyan transition-colors duration-300">
          {cert.title}
        </h3>
        
        <p className="mb-6 font-mono text-xs tracking-wider text-text-muted">
          {cert.issuer}
        </p>

        <div className="mt-auto">
          <a
            href={cert.link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded border border-neon-cyan/30 bg-neon-cyan/5 py-2.5 font-mono text-[10px] tracking-[0.2em] text-neon-cyan uppercase transition-all duration-300 hover:bg-neon-cyan/20 hover:shadow-[0_0_15px_rgba(0,255,255,0.15)]"
          >
            View Certificate
            <span className="text-xs">→</span>
          </a>
        </div>
      </div>
    </div>
  )
}

function Certificates() {
  return (
    <section id="certificates" className="relative overflow-hidden px-4 py-24 md:px-8 md:py-32">
      {/* Background Decorative Elements */}
      <div className="absolute top-1/4 right-0 h-64 w-64 rounded-full bg-neon-cyan/5 blur-[100px]" />
      <div className="absolute bottom-1/4 left-0 h-64 w-64 rounded-full bg-neon-purple/5 blur-[100px]" />
      
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          label="achievements_v2"
          title="Certificates"
          subtitle="Continuous learning through industry-recognized certifications and professional development."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certificates.map((cert, index) => (
            <CertificateCard key={cert.id} cert={cert} index={index} />
          ))}
        </div>
        
        {/* Narrative Overlay for Story Mode (Invisible by default, triggered by Chapter) */}
        <div className="mt-16 max-w-2xl mx-auto rounded-lg border border-neon-cyan/10 bg-cyber-bg/40 p-6 text-center italic text-text-muted/80 backdrop-blur-sm md:mt-24">
          <p className="font-mono text-xs leading-relaxed md:text-sm">
            "Every certification unlocked new skills, strengthened technical foundations, and prepared me for real-world software engineering challenges."
          </p>
        </div>
      </div>
    </section>
  )
}

export default memo(Certificates)
