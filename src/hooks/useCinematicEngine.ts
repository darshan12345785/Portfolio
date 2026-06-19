import { useEffect } from 'react'
import { ScrollTrigger } from '../lib/gsap'
import { initLenis, destroyLenis } from '../lib/scroll'
import { setupScrollAnimations } from '../lib/scroll-animations'

export function useCinematicEngine(recruiterMode: boolean) {
  useEffect(() => {
    if (recruiterMode) {
      destroyLenis()
    } else {
      initLenis()
      setupScrollAnimations()
    }

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 350)

    return () => {
      window.clearTimeout(refreshTimer)
      destroyLenis()
    }
  }, [recruiterMode])
}
