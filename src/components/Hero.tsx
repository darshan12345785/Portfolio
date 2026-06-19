import { memo, type MouseEvent } from 'react'
import { motion } from 'framer-motion'
import { profile, typewriterPhrases } from '../data/portfolio'
import { useTypewriter } from '../hooks/useTypewriter'
import { useStoryActions } from '../context/StoryContext'
import HeroBackground from './HeroBackground'
import AnimatedTitle from './AnimatedTitle'
import StartButton from './StartButton'

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

function Hero() {
  const typedText = useTypewriter({ phrases: typewriterPhrases })
  const { playStart } = useStoryActions()

  function handleEnter(e: MouseEvent<HTMLAnchorElement>) {
    e.preventDefault()
    playStart()
  }

  return (
    <section
      id="home"
      className="relative flex h-screen min-h-[600px] items-center justify-center overflow-hidden"
    >
      <HeroBackground />

      <div className="hero-cinematic-layer relative z-10 mx-auto flex h-full max-w-6xl flex-col items-center justify-center px-4 text-center md:px-8">
        <motion.div
          custom={0.1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-neon-cyan/30 bg-cyber-panel/50 px-5 py-2 font-mono text-[10px] tracking-[0.3em] text-neon-cyan uppercase backdrop-blur-md sm:text-xs"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-cyan opacity-50" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-neon-cyan" />
          </span>
          System Ready
        </motion.div>

        <AnimatedTitle />

        <motion.p
          custom={0.15}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6 font-mono text-sm tracking-widest text-text-muted uppercase md:text-base"
        >
          {profile.name} — {profile.title}
        </motion.p>

        <motion.div
          custom={0.18}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6 flex h-7 items-center justify-center font-mono text-xs text-neon-cyan-dim sm:text-sm"
        >
          <span className="mr-2 text-neon-cyan">&gt;</span>
          {typedText}
          <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-neon-cyan" />
        </motion.div>

        <motion.div
          custom={0.2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-14"
        >
          <StartButton />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <a
          href="#journey"
          onClick={handleEnter}
          className="flex flex-col items-center gap-2 text-text-muted transition-colors duration-200 hover:text-neon-cyan"
        >
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase">Enter</span>
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            className="text-neon-cyan"
          >
            ↓
          </motion.span>
        </a>
      </motion.div>
    </section>
  )
}

export default memo(Hero)
