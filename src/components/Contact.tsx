import { memo, useState, type FormEvent } from 'react'
import { profile } from '../data/portfolio'
import SectionHeading from './SectionHeading'

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section id="contact" className="relative px-4 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-2xl">
        <SectionHeading
          label="multiplayer"
          title="Connect"
          subtitle="Ready for co-op? Send a transmission."
        />

        <div className="glow-box rounded-lg border border-cyber-border bg-cyber-panel/80 p-8 backdrop-blur-sm">
          <div className="mb-8 flex flex-wrap justify-center gap-6">
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 font-mono text-sm text-text-muted transition-colors hover:text-neon-cyan"
            >
              <span className="text-neon-cyan">@</span> {profile.email}
            </a>
            <a
              href={"https://github.com/darshan12345785"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-mono text-sm text-text-muted transition-colors hover:text-neon-cyan"
            >
              <span className="text-neon-cyan">{'</>'}</span> GitHub
            </a>
            <a
              href={"https://www.linkedin.com/in/darshan-alva/"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-mono text-sm text-text-muted transition-colors hover:text-neon-cyan"
            >
              <span className="text-neon-cyan">in</span> LinkedIn
            </a>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="name" className="mb-2 block font-mono text-xs tracking-wider text-text-muted uppercase">
                Player Name
              </label>
              <input
                id="name"
                type="text"
                required
                className="w-full rounded border border-cyber-border bg-cyber-bg px-4 py-3 font-mono text-sm text-text-primary outline-none transition-colors focus:border-neon-cyan/50"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="mb-2 block font-mono text-xs tracking-wider text-text-muted uppercase">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                className="w-full rounded border border-cyber-border bg-cyber-bg px-4 py-3 font-mono text-sm text-text-primary outline-none transition-colors focus:border-neon-cyan/50"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block font-mono text-xs tracking-wider text-text-muted uppercase">
                Message
              </label>
              <textarea
                id="message"
                required
                rows={4}
                className="w-full resize-none rounded border border-cyber-border bg-cyber-bg px-4 py-3 font-mono text-sm text-text-primary outline-none transition-colors focus:border-neon-cyan/50"
                placeholder="Your transmission..."
              />
            </div>
            <button
              type="submit"
              className="glow-box w-full rounded border border-neon-cyan/50 bg-neon-cyan/10 py-3 font-mono text-sm tracking-wider text-neon-cyan uppercase transition-all hover:bg-neon-cyan/20"
            >
              {submitted ? 'Transmission Sent ✓' : 'Send Transmission'}
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

export default memo(Contact)
