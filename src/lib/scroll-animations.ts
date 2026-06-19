import { gsap, ScrollTrigger } from './gsap'

let initialized = false

export function setupScrollAnimations() {
  if (initialized) {
    ScrollTrigger.refresh()
    return
  }
  initialized = true

  ScrollTrigger.batch('.timeline-entry', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => {
      gsap.fromTo(
        batch,
        { opacity: 0, y: 32 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
        },
      )
    },
  })

  ScrollTrigger.batch('.section-reveal', {
    start: 'top 88%',
    once: true,
    onEnter: (batch) => {
      gsap.fromTo(
        batch,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.05,
          ease: 'power3.out',
        },
      )
    },
  })

  ScrollTrigger.batch('.level-card-enter', {
    start: 'top 92%',
    once: true,
    onEnter: (batch) => {
      gsap.fromTo(
        batch,
        { opacity: 0, y: 28 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power3.out',
        },
      )
    },
  })
}
