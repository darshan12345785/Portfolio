import { profile, skills, projects, certificates } from '../data/portfolio'

export default function RecruiterView() {
  const handleHireMe = () => {
    const subject = encodeURIComponent('Interview Opportunity for Darshan Alva')
    window.location.href = `mailto:${profile.email}?subject=${subject}`
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pt-28 pb-20 md:px-8">
      {/* Top Banner Alert */}
      <div className="mb-8 rounded-lg border border-green-500/30 bg-green-500/5 px-4 py-3 text-center font-mono text-xs text-green-400 shadow-[inset_0_0_10px_rgba(34,197,94,0.02)]">
        ⚡ <span className="font-bold">RECRUITER MODE ACTIVE</span>: Simplified view enabled. Press <kbd className="rounded border border-green-500/40 bg-cyber-bg px-1 py-0.5 text-[10px] font-bold">R</kbd> to return to Story Mode.
      </div>

      {/* Profile Header */}
      <header className="rounded-lg border border-cyber-border bg-cyber-panel/60 p-6 md:p-8 backdrop-blur-sm shadow-md mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div>
            <span className="font-mono text-xs text-neon-cyan tracking-widest uppercase block mb-1">
              // candidate_profile
            </span>
            <h1 className="font-display text-3xl md:text-4xl font-black text-text-primary uppercase tracking-wide">
              {profile.name}
            </h1>
            <p className="font-mono text-sm text-text-muted mt-2">
              {profile.title} • {profile.location}
            </p>
          </div>
          
          <div className="flex flex-wrap gap-3 w-full md:w-auto">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 md:flex-initial text-center rounded border border-neon-cyan/50 bg-neon-cyan/10 px-6 py-2.5 font-mono text-xs tracking-wider text-neon-cyan uppercase hover:bg-neon-cyan/20 transition-colors"
            >
              Download Resume
            </a>
            <button
              onClick={handleHireMe}
              className="flex-1 md:flex-initial cursor-pointer rounded bg-neon-cyan px-6 py-2.5 font-mono text-xs font-bold tracking-wider text-cyber-bg hover:bg-neon-cyan-dim transition-colors"
            >
              Hire Me
            </button>
          </div>
        </div>

        <div className="mt-6 border-t border-cyber-border/60 pt-6 grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs text-text-muted">
          <div>
            <span className="text-neon-cyan mr-1.5">📧</span>
            <a href={`mailto:${profile.email}`} className="hover:text-neon-cyan transition-colors">
              {profile.email}
            </a>
          </div>
          <div>
            <span className="text-neon-cyan mr-1.5">🐙</span>
            <a href={"https://github.com/darshan12345785"} target="_blank" rel="noopener noreferrer" className="hover:text-neon-cyan transition-colors">
              GitHub Profile
            </a>
          </div>
          <div>
            <span className="text-neon-cyan mr-1.5">💼</span>
            <a href={"https://www.linkedin.com/in/darshan-alva/"} target="_blank" rel="noopener noreferrer" className="hover:text-neon-cyan transition-colors">
              LinkedIn Profile
            </a>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Summary, Skills, Certificates */}
        <div className="lg:col-span-5 space-y-8">
          {/* Profile Summary */}
          <section id="summary" className="rounded-lg border border-cyber-border bg-cyber-panel/60 p-6 backdrop-blur-sm">
            <h2 className="font-display text-sm font-bold text-text-primary tracking-widest uppercase border-b border-cyber-border pb-3 mb-4">
              Profile Summary
            </h2>
            <p className="font-mono text-xs leading-relaxed text-text-muted">
              Results-oriented developer with a strong foundation in computer science and practical experience building intelligent applications. Specialized in full-stack architecture, machine learning integration, and creating highly interactive user interfaces. Committed to writing clean, maintainable code and solving complex technical challenges.
            </p>
          </section>

          {/* Key Skills */}
          <section id="skills" className="rounded-lg border border-cyber-border bg-cyber-panel/60 p-6 backdrop-blur-sm">
            <h2 className="font-display text-sm font-bold text-text-primary tracking-widest uppercase border-b border-cyber-border pb-3 mb-4">
              Technical Skills
            </h2>
            <div className="space-y-4">
              {/* Group skills by category */}
              {Array.from(new Set(skills.map(s => s.category))).map(category => (
                <div key={category}>
                  <h3 className="font-mono text-[10px] font-bold text-neon-cyan uppercase mb-2">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {skills.filter(s => s.category === category).map(skill => (
                      <span
                        key={skill.name}
                        className="rounded border border-cyber-border bg-cyber-bg px-2.5 py-1 font-mono text-[10px] text-text-primary"
                      >
                        {skill.name} <span className="text-neon-cyan text-[9px] opacity-75">{skill.level}%</span>
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Certificates */}
          <section id="certificates" className="rounded-lg border border-cyber-border bg-cyber-panel/60 p-6 backdrop-blur-sm">
            <h2 className="font-display text-sm font-bold text-text-primary tracking-widest uppercase border-b border-cyber-border pb-3 mb-4">
              Certifications
            </h2>
            <div className="space-y-4">
              {certificates.map((cert) => (
                <div key={cert.id} className="flex items-start gap-3 border-b border-cyber-border/40 pb-3 last:border-b-0 last:pb-0">
                  <span className="text-xl mt-0.5">{cert.icon}</span>
                  <div>
                    <h4 className="font-mono text-xs font-bold text-text-primary leading-tight">
                      {cert.title}
                    </h4>
                    <p className="font-mono text-[10px] text-text-muted mt-1">
                      {cert.issuer} • {cert.year}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Side: Projects */}
        <div className="lg:col-span-7 space-y-8">
          <section id="levels" className="rounded-lg border border-cyber-border bg-cyber-panel/60 p-6 backdrop-blur-sm">
            <h2 className="font-display text-sm font-bold text-text-primary tracking-widest uppercase border-b border-cyber-border pb-3 mb-6">
              Projects & Boss Battles
            </h2>
            
            <div className="space-y-6">
              {projects.map((project) => (
                <article
                  key={project.id}
                  className="rounded border border-cyber-border bg-cyber-bg/60 p-5 hover:border-neon-cyan/40 transition-colors"
                >
                  <div className="flex justify-between items-start gap-2 mb-3">
                    <div>
                      <span className="font-mono text-[9px] text-neon-cyan uppercase">
                        BOSS BATTLE #0{project.id}
                      </span>
                      <h3 className="font-display text-base font-bold text-text-primary mt-0.5">
                        {project.title}
                      </h3>
                    </div>
                    <span className="rounded border border-cyber-border bg-cyber-panel px-2 py-0.5 font-mono text-[8px] uppercase text-text-muted">
                      {project.status === 'Completed' ? 'Cleared' : 'Active'}
                    </span>
                  </div>

                  <div className="space-y-3 font-mono text-xs leading-relaxed">
                    <div>
                      <span className="text-neon-magenta text-[9px] uppercase font-bold block mb-0.5">// Challenge:</span>
                      <p className="text-text-muted">{project.challenge}</p>
                    </div>
                    <div>
                      <span className="text-neon-cyan text-[9px] uppercase font-bold block mb-1">// Weapon:</span>
                      <div className="flex flex-wrap gap-1 mt-0.5">
                        {project.weapon.map(w => (
                          <span key={w} className="rounded border border-neon-cyan/25 bg-neon-cyan/5 px-1.5 py-0.5 text-[9px] text-neon-cyan">
                            {w}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-yellow-400 text-[9px] uppercase font-bold block mb-0.5">// Reward:</span>
                      <p className="text-yellow-400/90 font-medium">🏆 {project.reward}</p>
                    </div>
                  </div>

                  {(project.link || project.github) && (
                    <div className="mt-4 pt-3 border-t border-cyber-border/40 flex gap-4 font-mono text-xs">
                      {project.link && project.link !== '#' && (
                        <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-neon-cyan hover:underline">
                          Live Demo ↗
                        </a>
                      )}
                      {project.github && project.github !== '#' && (
                        <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-neon-cyan hover:underline">
                          View Code ↗
                        </a>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Direct Contact Form */}
      <section id="contact" className="mt-8 rounded-lg border border-cyber-border bg-cyber-panel/60 p-6 md:p-8 backdrop-blur-sm">
        <h2 className="font-display text-sm font-bold text-text-primary tracking-widest uppercase border-b border-cyber-border pb-3 mb-6">
          Direct Contact
        </h2>
        <div className="max-w-xl">
          <p className="font-mono text-xs text-text-muted mb-6 leading-relaxed">
            Interested in discussing opportunities, reviewing code quality, or scheduling a technical interview? Send a direct message below or email at <a href={`mailto:${profile.email}`} className="text-neon-cyan hover:underline">{profile.email}</a>.
          </p>

          <form action={`https://formspree.io/f/${profile.email}`} method="POST" className="space-y-4 font-mono text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="recruiter-name" className="block text-text-muted mb-1 uppercase tracking-wider text-[9px]">Name</label>
                <input
                  id="recruiter-name"
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  className="w-full rounded border border-cyber-border bg-cyber-bg p-3 text-text-primary focus:border-neon-cyan/50 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="recruiter-email" className="block text-text-muted mb-1 uppercase tracking-wider text-[9px]">Email</label>
                <input
                  id="recruiter-email"
                  type="email"
                  name="email"
                  required
                  placeholder="your.email@company.com"
                  className="w-full rounded border border-cyber-border bg-cyber-bg p-3 text-text-primary focus:border-neon-cyan/50 focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label htmlFor="recruiter-message" className="block text-text-muted mb-1 uppercase tracking-wider text-[9px]">Message</label>
              <textarea
                id="recruiter-message"
                name="message"
                required
                rows={4}
                placeholder="Job description details, interview schedules..."
                className="w-full rounded border border-cyber-border bg-cyber-bg p-3 text-text-primary focus:border-neon-cyan/50 focus:outline-none resize-none"
              />
            </div>
            <button
              type="submit"
              className="cursor-pointer rounded bg-neon-cyan/15 border border-neon-cyan/40 px-6 py-3 font-bold tracking-wider text-neon-cyan uppercase hover:bg-neon-cyan/20 hover:border-neon-cyan transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  )
}
