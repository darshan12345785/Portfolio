export interface Chapter {
  id: string
  num: string
  roman: string
  title: string
  tagline: string
  sectionId: string
}

export const chapters: Chapter[] = [
  {
    id: 'home',
    num: '01',
    roman: 'I',
    title: 'Prologue',
    tagline: 'Your Life. Playable.',
    sectionId: 'home',
  },
  {
    id: 'journey',
    num: '02',
    roman: 'II',
    title: 'The Journey',
    tagline: 'Life Timeline',
    sectionId: 'journey',
  },
  {
    id: 'skills',
    num: '03',
    roman: 'III',
    title: 'Skill Tree',
    tagline: 'Power Ups Unlocked',
    sectionId: 'skills',
  },
  {
    id: 'levels',
    num: '04',
    roman: 'IV',
    title: 'Mission Select',
    tagline: 'Project Levels',
    sectionId: 'levels',
  },
  {
    id: 'certificates',
    num: '05',
    roman: 'V',
    title: 'Continuous Learning',
    tagline: 'Every certification unlocked new skills, strengthened technical foundations, and prepared me for real-world engineering challenges.',
    sectionId: 'certificates',
  },
  {
    id: 'achievements',
    num: '06',
    roman: 'VI',
    title: 'Trophy Room',
    tagline: 'Achievements',
    sectionId: 'achievements',
  },
  {
    id: 'contact',
    num: '07',
    roman: 'VII',
    title: 'Co-Op Mode',
    tagline: 'Connect & Play',
    sectionId: 'contact',
  },
  {
    id: 'complete',
    num: '08',
    roman: 'VIII',
    title: 'Mission Complete',
    tagline: 'Journey Completed. Software Engineer Unlocked.',
    sectionId: 'complete',
  },
]

export function getChapterById(id: string) {
  return chapters.find((c) => c.id === id)
}
