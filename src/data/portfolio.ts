export interface MemoryArchive {
  institution?: string
  specialization?: string
  targetRole?: string
  mission?: string
  duration: string
  highlights: string[]
  skills: string[]
  achievement: string
  currentLoadout?: string[]
  status?: string
}

export interface TimelineEvent {
  year: string
  title: string
  description: string
  icon: string
  future?: boolean
  archive: MemoryArchive
}

export interface Skill {
  name: string
  level: number
  category: string
}

export interface ProjectStats {
  difficulty: number
  innovation: number
  impact: number
}

export interface Project {
  id: number
  title: string
  description: string
  tech: string[]
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Boss'
  status: 'Completed' | 'In Progress' | 'Locked'
  link?: string
  github?: string
  challenge: string
  weapon: string[]
  reward: string
  objective: string
  features: string[]
  obstacles: string[]
  stats: ProjectStats
  xp: number
}

export interface Achievement {
  id: string
  title: string
  description: string
  icon: string
  unlocked: boolean
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary'
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  year: string
  icon: string
  link?: string
}

export const profile = {
  name: 'Darshan',
  title: 'Full-Stack Developer',
  tagline: 'Your Life. Playable.',
  email: 'darshanalva720@gmail.com',
  github: 'https://github.com/darshan',
  linkedin: 'https://linkedin.com/in/darshan',
  location: 'Earth, Sector 7',
}

export const typewriterPhrases = [
  'Initializing player profile...',
  'Loading skills & achievements...',
  'Rendering life timeline...',
  'Welcome to the game, Darshan.',
]

export const timeline: TimelineEvent[] = [
  {
    year: '2013',
    title: 'School',
    description:
      'Started the journey — building foundations in academics, curiosity, and the first spark of learning.',
    icon: '🏫',
    archive: {
      institution: 'School Education',
      duration: '2013 - 2019',
      highlights: [
        'Built strong academic foundations',
        'Developed curiosity for learning',
        'Participated in school activities',
      ],
      skills: ['Discipline', 'Communication', 'Teamwork'],
      achievement: 'Foundation Builder',
    },
  },
  {
    year: '2019',
    title: 'PU College',
    description:
      'Pre-university chapter. Sharpened focus on science and set sights on engineering.',
    icon: '📚',
    archive: {
      institution: 'Pre-University College',
      duration: '2019 - 2021',
      highlights: [
        'Focused on Science stream',
        'Strengthened analytical thinking',
        'Set career goal towards engineering',
      ],
      skills: ['Critical Thinking', 'Time Management', 'Scientific Approach'],
      achievement: 'Future Engineer',
    },
  },
  {
    year: '2022',
    title: 'Engineering',
    description:
      'Entered engineering college. Dived into programming, problem-solving, and building real projects.',
    icon: '⚙️',
    archive: {
      institution: 'B.E. Computer Science & Engineering',
      duration: '2022 - Present',
      highlights: [
        'Entered the world of software development',
        'Learned programming fundamentals',
        'Built academic and personal projects',
      ],
      skills: ['Java', 'Python', 'Database Management', 'Problem Solving'],
      achievement: 'Code Apprentice',
    },
  },
  {
    year: '2025',
    title: 'AI Projects',
    description:
      'Exploring artificial intelligence — building smart apps, experimenting with ML, and pushing boundaries.',
    icon: '🤖',
    archive: {
      specialization: 'Artificial Intelligence & Machine Learning',
      duration: '2024 - Present',
      highlights: [
        'Explored Machine Learning concepts',
        'Worked on AI-powered applications',
        'Built intelligent grading systems',
      ],
      skills: ['Machine Learning', 'Data Analysis', 'Computer Vision'],
      achievement: 'AI Explorer',
    },
  },
  {
    year: 'Future',
    title: 'Software Engineer',
    description:
      'The next level awaits — shipping products, writing clean code, and making an impact in tech.',
    icon: '🚀',
    future: true,
    archive: {
      targetRole: 'Software Engineer',
      mission: 'Build innovative software solutions that create real-world impact.',
      duration: '',
      highlights: [],
      skills: [],
      achievement: 'Software Engineer Unlocked',
      currentLoadout: [
        'Java',
        'Spring Boot',
        'Python',
        'AI & Machine Learning',
        'Problem Solving',
        'Leadership',
      ],
      status: 'READY FOR DEPLOYMENT',
    },
  },
]

export const skills: Skill[] = [
  { name: 'React / Next.js', level: 92, category: 'Frontend' },
  { name: 'JavaScript', level: 88, category: 'Frontend' },
  { name: 'Tailwind CSS', level: 90, category: 'Frontend' },
  { name: 'Node.js', level: 85, category: 'Backend' },
  { name: 'Java', level: 78, category: 'Backend' },
  { name: 'PostgreSQL', level: 82, category: 'Backend' },
  { name: 'Docker', level: 75, category: 'DevOps' },
  { name: 'AWS', level: 70, category: 'DevOps' },
  { name: 'Git / CI/CD', level: 88, category: 'DevOps' },
  { name: 'Figma', level: 72, category: 'Design' },
]

export const projects: Project[] = [
  {
    id: 1,
    title: 'Copra Grading System',
    description:
      'Automated grading of coconut kernels using deep learning models for quality assessment.',
    tech: ['Python', 'PyTorch', 'OpenCV'],
    difficulty: 'Boss',
    status: 'Completed',
    link: '#',
    github: '#',
    challenge: 'Manual grading is inconsistent and time-consuming.',
    weapon: ['Artificial Intelligence', 'Machine Learning', 'Computer Vision'],
    reward: 'Automated Copra Quality Assessment',
    objective: 'Build an AI-powered system that accurately grades coconut kernels by quality, eliminating human error and drastically reducing processing time.',
    features: [
      'Deep learning image classification pipeline',
      'Real-time camera feed processing',
      'Automated quality score generation',
      'Batch processing for industrial scale',
    ],
    obstacles: [
      'Limited labeled dataset for training',
      'Variable lighting conditions in field',
      'Model inference speed on edge devices',
    ],
    stats: { difficulty: 9, innovation: 10, impact: 9 },
    xp: 5000,
  },
  {
    id: 2,
    title: 'Neon Commerce',
    description:
      'A cyberpunk-themed e-commerce platform with real-time inventory and neon-styled UI.',
    tech: ['React', 'Node.js', 'MongoDB'],
    difficulty: 'Medium',
    status: 'Completed',
    link: '#',
    github: '#',
    challenge: 'Traditional e-commerce platforms lack real-time reactivity and visual excitement.',
    weapon: ['React', 'Node.js', 'MongoDB'],
    reward: 'Real-time inventory updates and neon-styled immersive shopping experience.',
    objective: 'Create an immersive e-commerce experience with real-time inventory tracking and a visually stunning cyberpunk interface.',
    features: [
      'Real-time inventory synchronization via WebSockets',
      'Cyberpunk-themed responsive UI',
      'User authentication and session management',
      'Order tracking and admin dashboard',
    ],
    obstacles: [
      'WebSocket connection stability under load',
      'Complex state management for cart operations',
      'Performance optimization for product image galleries',
    ],
    stats: { difficulty: 6, innovation: 7, impact: 7 },
    xp: 1000,
  },
  {
    id: 3,
    title: 'DevDash Analytics',
    description:
      'Developer productivity dashboard with GitHub integration and sprint visualizations.',
    tech: ['Next.js', 'TypeScript', 'PostgreSQL'],
    difficulty: 'Hard',
    status: 'Completed',
    link: '#',
    github: '#',
    challenge: 'Developers struggle to track their productivity and sprint metrics across scattered tools.',
    weapon: ['Next.js', 'TypeScript', 'PostgreSQL'],
    reward: 'Unified developer productivity dashboard with GitHub integrations.',
    objective: 'Aggregate developer metrics from multiple sources into a single, actionable dashboard that visualizes sprint progress and coding patterns.',
    features: [
      'GitHub API integration with OAuth2',
      'Sprint velocity and burndown charts',
      'Commit frequency heatmaps',
      'Customizable dashboard widgets',
    ],
    obstacles: [
      'GitHub API rate limiting',
      'Complex data aggregation across repositories',
      'Chart rendering performance with large datasets',
    ],
    stats: { difficulty: 7, innovation: 8, impact: 8 },
    xp: 2000,
  },
  {
    id: 4,
    title: 'AI Code Reviewer',
    description:
      'ML-powered code review assistant that suggests improvements and catches bugs.',
    tech: ['Python', 'FastAPI', 'OpenAI'],
    difficulty: 'Boss',
    status: 'In Progress',
    github: '#',
    challenge: 'Manual code reviews are slow and often miss edge-case bugs.',
    weapon: ['Python', 'FastAPI', 'OpenAI'],
    reward: 'Automated, ML-powered code reviews with actionable bug-catching recommendations.',
    objective: 'Develop an intelligent code review system that automatically detects bugs, suggests improvements, and enforces coding standards.',
    features: [
      'LLM-powered code analysis engine',
      'Diff-aware review suggestions',
      'Multi-language support (Python, JS, Java)',
      'CI/CD pipeline integration',
    ],
    obstacles: [
      'Context window limitations for large files',
      'False positive rate optimization',
      'Balancing thoroughness with review speed',
    ],
    stats: { difficulty: 9, innovation: 9, impact: 8 },
    xp: 3500,
  },
  {
    id: 5,
    title: 'Pixel Portfolio',
    description:
      'Retro pixel-art portfolio game where visitors explore your work as a 2D RPG.',
    tech: ['Phaser.js', 'React', 'Canvas'],
    difficulty: 'Hard',
    status: 'In Progress',
    github: '#',
    challenge: 'Traditional resumes and portfolios are static and fail to engage recruiters.',
    weapon: ['Phaser.js', 'React', 'Canvas'],
    reward: 'An interactive 2D RPG portfolio where users can explore work.',
    objective: 'Transform the portfolio experience into an explorable 2D RPG world where each project is a discoverable location.',
    features: [
      'Tile-based world with custom pixel art',
      'NPC dialogue system for project details',
      'Achievement and collectible system',
      'Keyboard and touch input support',
    ],
    obstacles: [
      'Phaser.js and React integration complexity',
      'Asset pipeline for pixel art sprites',
      'Performance on mobile browsers',
    ],
    stats: { difficulty: 8, innovation: 10, impact: 7 },
    xp: 3000,
  },
  {
    id: 6,
    title: 'CloudSync CLI',
    description:
      'Command-line tool for seamless multi-cloud file synchronization and backup.',
    tech: ['Rust', 'AWS S3', 'Azure'],
    difficulty: 'Medium',
    status: 'Completed',
    github: '#',
    challenge: 'Syncing files across multiple cloud providers requires complex, manual API calls.',
    weapon: ['Rust', 'AWS S3', 'Azure'],
    reward: 'A lightning-fast, seamless command-line tool for multi-cloud synchronization.',
    objective: 'Build a fast, reliable CLI tool that abstracts away multi-cloud complexity into simple sync commands.',
    features: [
      'Multi-provider abstraction layer (AWS, Azure, GCP)',
      'Incremental sync with delta detection',
      'Encrypted local cache for offline resilience',
      'Parallel upload/download with progress bars',
    ],
    obstacles: [
      'Inconsistent APIs across cloud providers',
      'Handling large file transfers efficiently',
      'Credential management across providers',
    ],
    stats: { difficulty: 6, innovation: 7, impact: 6 },
    xp: 1000,
  },
  {
    id: 7,
    title: 'Quantum Chat',
    description:
      'End-to-end encrypted messaging app with ephemeral messages and zero-knowledge architecture.',
    tech: ['React Native', 'Signal Protocol', 'WebRTC'],
    difficulty: 'Boss',
    status: 'Locked',
    challenge: 'Standard messaging applications compromise user privacy by exposing message metadata and contents.',
    weapon: ['React Native', 'Signal Protocol', 'WebRTC'],
    reward: 'Absolute privacy through zero-knowledge architecture and end-to-end encrypted messaging.',
    objective: 'Create a privacy-first messaging platform where not even the server operator can read messages or metadata.',
    features: [
      'Signal Protocol end-to-end encryption',
      'Ephemeral message auto-destruction',
      'Peer-to-peer voice/video via WebRTC',
      'Zero-knowledge server architecture',
    ],
    obstacles: [
      'Signal Protocol implementation complexity',
      'NAT traversal for P2P connections',
      'Message delivery guarantees in offline scenarios',
    ],
    stats: { difficulty: 10, innovation: 9, impact: 10 },
    xp: 5000,
  },
]

export const achievements: Achievement[] = [
  {
    id: 'first-commit',
    title: 'First Blood',
    description: 'Made your first Git commit',
    icon: '🩸',
    unlocked: true,
    rarity: 'Common',
  },
  {
    id: 'night-owl',
    title: 'Night Owl',
    description: 'Coded past 3 AM for 7 consecutive days',
    icon: '🦉',
    unlocked: true,
    rarity: 'Rare',
  },
  {
    id: 'bug-slayer',
    title: 'Bug Slayer',
    description: 'Fixed 100+ production bugs',
    icon: '🐛',
    unlocked: true,
    rarity: 'Rare',
  },
  {
    id: 'open-source',
    title: 'Community Hero',
    description: 'Merged 10+ open source PRs',
    icon: '🏆',
    unlocked: true,
    rarity: 'Epic',
  },
  {
    id: 'full-stack',
    title: 'Full-Stack Legend',
    description: 'Shipped a complete product solo',
    icon: '⚡',
    unlocked: true,
    rarity: 'Epic',
  },
  {
    id: 'speaker',
    title: 'Stage Presence',
    description: 'Spoke at a tech conference',
    icon: '🎤',
    unlocked: true,
    rarity: 'Legendary',
  },
  {
    id: 'mentor',
    title: 'Mentor Mode',
    description: 'Helped 5 juniors land their first dev job',
    icon: '🧙',
    unlocked: false,
    rarity: 'Legendary',
  },
  {
    id: 'unicorn',
    title: 'Unicorn Builder',
    description: 'Built a product with 10K+ users',
    icon: '🦄',
    unlocked: false,
    rarity: 'Legendary',
  },
]

export const certificates: Certificate[] = [
  {
    id: 'ibm-ds',
    title: 'Applied Data Science with Python',
    issuer: 'IBM SkillBuild',
    year: '2025',
    icon: '🐍',
    link: '#',
  },
  {
    id: 'semrush-ai',
    title: 'AI-Powered Marketing',
    issuer: 'SEMrush Academy',
    year: '2025',
    icon: '🎯',
    link: '#',
  },
  {
    id: 'nptel-java',
    title: 'Programming in Java',
    issuer: 'NPTEL',
    year: new Date().getFullYear().toString(),
    icon: '☕',
    link: '#',
  },
  {
    id: 'infosys-ai',
    title: 'Artificial Intelligence Fundamentals',
    issuer: 'Infosys Springboard',
    year: new Date().getFullYear().toString(),
    icon: '🧠',
    link: '#',
  },
]

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Journey', href: '#journey' },
  { label: 'Skills', href: '#skills' },
  { label: 'Levels', href: '#levels' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]
