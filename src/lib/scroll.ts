import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

let lenis: Lenis | null = null
let rafId = 0

const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t))

export function initLenis() {
  if (lenis) return lenis

  lenis = new Lenis({
    duration: 1.05,
    easing: easeOutExpo,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1.2,
  })

  document.documentElement.classList.add('lenis', 'lenis-smooth')
  lenis.on('scroll', ScrollTrigger.update)

  const raf = (time: number) => {
    lenis?.raf(time)
    rafId = requestAnimationFrame(raf)
  }
  rafId = requestAnimationFrame(raf)

  return lenis
}

export function destroyLenis() {
  cancelAnimationFrame(rafId)
  document.documentElement.classList.remove('lenis', 'lenis-smooth')
  lenis?.destroy()
  lenis = null
}

export function getLenis() {
  return lenis
}

export function scrollToSection(sectionId: string, duration = 1.2): Promise<void> {
  const target = document.getElementById(sectionId)

  return new Promise((resolve) => {
    if (lenis && target) {
      lenis.scrollTo(target, {
        duration,
        easing: easeOutExpo,
        onComplete: () => resolve(),
      })
      return
    }

    gsap.to(window, {
      duration,
      scrollTo: { y: `#${sectionId}`, autoKill: true },
      ease: 'power2.inOut',
      onComplete: resolve,
    })
  })
}
