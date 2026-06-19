import { memo } from 'react'
import { motion } from 'framer-motion'

const title = 'Your Life. Playable.'
const words = title.split(' ')

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.12 },
  },
}

const word = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
}

function AnimatedTitle() {
  return (
    <motion.h1
      variants={container}
      initial="hidden"
      animate="visible"
      className="font-display text-4xl leading-tight font-black tracking-tight sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl"
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden">
          <motion.span
            variants={word}
            className={`inline-block ${
              i === words.length - 1 ? 'glow-cyan text-neon-cyan' : 'text-text-primary'
            }`}
          >
            {w}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 0.9, repeat: Infinity, repeatDelay: 0.8 }}
        className="ml-1 inline-block h-[0.9em] w-[3px] translate-y-1 bg-neon-cyan align-middle shadow-[0_0_12px_var(--color-neon-cyan)]"
      />
    </motion.h1>
  )
}

export default memo(AnimatedTitle)
