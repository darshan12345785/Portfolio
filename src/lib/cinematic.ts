import { gsap } from './gsap'
import { chapters, type Chapter } from '../data/chapters'
import { scrollToSection } from './scroll'

export interface ChapterOverlay {
  panel: HTMLDivElement | null
  vignette: HTMLDivElement | null
  content: HTMLDivElement | null
  num: HTMLSpanElement | null
  title: HTMLHeadingElement | null
  tagline: HTMLParagraphElement | null
}

export const cinematicState = {
  activeChapterId: null as string | null,
  isTransitioning: false,
  skipChapterIntro: false,
  hasInitialized: false,
}

function setChapterText(chapter: Chapter, overlay: ChapterOverlay) {
  if (overlay.num) overlay.num.textContent = chapter.num
  if (overlay.title) overlay.title.textContent = chapter.title
  if (overlay.tagline) overlay.tagline.textContent = chapter.tagline
}

export function playChapterIntro(chapter: Chapter, overlay: ChapterOverlay): Promise<void> {
  const { panel, vignette, content, num, title, tagline } = overlay
  if (!panel || !content) return Promise.resolve()

  setChapterText(chapter, overlay)
  const textEls = [num, title, tagline].filter(Boolean)

  return new Promise((resolve) => {
    gsap
      .timeline({
        defaults: { ease: 'power3.out' },
        onComplete: resolve,
      })
      .set(panel, { opacity: 0, pointerEvents: 'none' })
      .set(vignette, { opacity: 0 })
      .set(content, { opacity: 0, y: 28 })
      .set(textEls, { opacity: 0, y: 16 })
      .to(vignette, { opacity: 1, duration: 0.25 }, 0)
      .to(panel, { opacity: 1, duration: 0.2 }, 0)
      .to(content, { opacity: 1, y: 0, duration: 0.4 }, 0.08)
      .to(textEls, { opacity: 1, y: 0, duration: 0.35, stagger: 0.06 }, 0.12)
      .to({}, { duration: 0.22 })
      .to(textEls, { opacity: 0, y: -12, duration: 0.28, stagger: 0.04, ease: 'power2.in' })
      .to(content, { opacity: 0, y: -14, duration: 0.3, ease: 'power2.in' }, '-=0.2')
      .to(vignette, { opacity: 0, duration: 0.25, ease: 'power2.in' }, '-=0.15')
      .to(panel, { opacity: 0, duration: 0.2, ease: 'power2.in' }, '-=0.2')
      .set(content, { clearProps: 'transform' })
  })
}

export async function playStartTransition(
  overlay: ChapterOverlay,
  onChapterChange: (chapter: Chapter, index: number) => void,
) {
  if (cinematicState.isTransitioning) return

  const journey = chapters[1]
  const heroLayer = document.querySelector('.hero-cinematic-layer')
  const camera = document.getElementById('camera-rig')

  cinematicState.isTransitioning = true
  cinematicState.skipChapterIntro = true

  const scrollPromise = scrollToSection('journey', 1.2)
  const introPromise = playChapterIntro(journey, overlay)

  const motionPromise = new Promise<void>((resolve) => {
    const motion = gsap.timeline({
      defaults: { ease: 'power2.inOut', duration: 1.2 },
      onComplete: resolve,
    })

    if (heroLayer) {
      motion.to(heroLayer, { y: -48, opacity: 0, transformOrigin: 'center center' }, 0)
    }
    if (camera) {
      motion.to(camera, { y: -100, transformOrigin: 'center top' }, 0)
    }
  })

  await Promise.all([scrollPromise, introPromise, motionPromise])

  if (camera) {
    gsap.to(camera, { y: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform' })
  }
  if (heroLayer) {
    gsap.set(heroLayer, { clearProps: 'all' })
  }

  cinematicState.activeChapterId = journey.id
  cinematicState.skipChapterIntro = false
  cinematicState.isTransitioning = false
  onChapterChange(journey, 1)
}

export async function handleChapterEnter(
  chapter: Chapter,
  index: number,
  overlay: ChapterOverlay,
  onChapterChange: (chapter: Chapter, index: number) => void,
) {
  if (cinematicState.activeChapterId === chapter.id) return

  if (cinematicState.skipChapterIntro || cinematicState.isTransitioning) {
    cinematicState.activeChapterId = chapter.id
    onChapterChange(chapter, index)
    return
  }

  const isFirst = !cinematicState.hasInitialized
  cinematicState.hasInitialized = true
  cinematicState.activeChapterId = chapter.id
  onChapterChange(chapter, index)

  if (isFirst || index === 0) return

  cinematicState.isTransitioning = true
  await playChapterIntro(chapter, overlay)
  cinematicState.isTransitioning = false
}

export function navigateToSection(sectionId: string) {
  if (cinematicState.isTransitioning) return

  cinematicState.skipChapterIntro = true

  scrollToSection(sectionId, 1).then(() => {
    const chapter = chapters.find((c) => c.sectionId === sectionId)
    if (chapter) {
      cinematicState.activeChapterId = chapter.id
    }
    cinematicState.skipChapterIntro = false
  })
}
