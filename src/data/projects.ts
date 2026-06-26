export type ProjectCategory = 'Brand Identity' | 'Print' | 'Packaging' | 'Digital'

export interface Project {
  id: string
  index: string
  title: string
  client: string
  category: ProjectCategory
  year: number
  accent: 'cyan' | 'magenta' | 'yellow'
  description: string
  tags: string[]
  /** Optional path to a real image dropped in /public. Falls back to a colour block if omitted. */
  thumbnail?: string
}

import concept1 from '../img/concept 1.png'
import finverImg from '../img/arch n finver/web Project Finver.jpg'
import archImg from '../img/arch n finver/arch (1).jpg'
import lucaImg from '../img/luca/pesentation 1.jpg'

// Replace with real projects. Keep `index` as a zero-padded string, e.g. "01".
export const projects: Project[] = [
  {
    id: 'finver-web',
    index: '01',
    title: 'Finver ',
    client: 'Finver',
    category: 'Digital',
    year: 2026,
    accent: 'cyan',
    description:
      'Social Media Content for Finver Microfinance',
    tags: ['Social Media', 'Content'],
    thumbnail: finverImg,
  },
  {
    id: 'arch-studio',
    index: '02',
    title: 'Arch Ben',
    client: 'Arch',
    category: 'Print',
    year: 2026,
    accent: 'magenta',
    description:
      'Visual identity and stationary design. Clean lines pulling inspiration from architectural forms.',
    tags: ['Social Media', 'Branding', 'Print'],
    thumbnail: archImg,
  },
  {
    id: 'luca-presentation',
    index: '03',
    title: 'Luca Mobile App',
    client: 'Luca',
    category: 'Digital',
    year: 2025,
    accent: 'yellow',
    description:
      'Design of  luca mobile  app Design for SA company that deals with Electricity and Municipality bills',
    tags: ['UX/UI'],
    thumbnail: lucaImg,
  },
  {
    id: 'concept-1',
    index: '04',
    title: 'Machmen Dovi',
    client: 'Personal',
    category: 'Digital',
    year: 2026,
    accent: 'cyan',
    description:
      'Exploratory digital concept exploring glassmorphic UI, glowing borders, and high-contrast typography.',
    tags: ['UI/UX', 'Concept'],
    thumbnail: concept1,
  },
]
