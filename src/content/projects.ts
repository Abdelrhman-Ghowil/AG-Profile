import type { LucideIcon } from 'lucide-react'
import { Bell, Database, Home, Image as ImageIcon, Search, Users, Zap } from 'lucide-react'

export type Project = {
  id: string
  slug: string
  image: string
  icon: LucideIcon
  tags: string[]
  link: string | null
  repo: string | null
  featured: boolean
  year?: string
  role?: string
  gallery?: string[]
}

export const projects: Project[] = [
  {
    id: 'hrEval',
    slug: 'hr-evaluation-system',
    image: '/project-hr-eval.jpg',
    icon: Users,
    tags: ['React', 'TypeScript', 'Tailwind', 'Django', 'PostgreSQL'],
    link: 'https://hr-evaluation-system.vercel.app/',
    repo: 'https://github.com/Abdelrhman-Ghowil/HR-Evaluation-System',
    featured: true,
    year: '2024',
    role: 'Full-stack',
    gallery: ['/project-hr-eval.jpg'],
  },
  {
    id: 'realEstate',
    slug: 'ninja-real-estate',
    image: '/project-real-estate.jpg',
    icon: Home,
    tags: ['React', 'TypeScript', 'Google Maps API', 'Tailwind'],
    link: 'https://ninja-real-estate-peach.vercel.app/',
    repo: 'https://github.com/Abdelrhman-Ghowil/ninja-real-estate',
    featured: true,
    year: '2024',
    role: 'Frontend',
    gallery: ['/project-real-estate.jpg'],
  },
  {
    id: 'hr',
    slug: 'hr-automation-suite',
    image: '/project-hr.jpg',
    icon: Database,
    tags: ['ClickUp', 'Zapier', 'Google Sheets', 'Gmail', 'PandaDoc'],
    link: null,
    repo: null,
    featured: false,
    role: 'Automation',
    gallery: ['/project-hr.jpg'],
  },
  {
    id: 'photomater',
    slug: 'photo-master',
    image: '/project-photomater.jpg',
    icon: ImageIcon,
    tags: ['AI', 'Image Processing', 'Automation'],
    link: 'https://photo-master.onshobbak.com/',
    repo: null,
    featured: false,
    role: 'Automation',
    gallery: ['/project-photomater.jpg'],
  },
  {
    id: 'seo',
    slug: 'seo-automation',
    image: '/project-seo.jpg',
    icon: Search,
    tags: ['Google App Script', 'Google Sheets', 'SEO', 'Analytics'],
    link: null,
    repo: null,
    featured: false,
    role: 'Automation',
    gallery: ['/project-seo.jpg'],
  },
  {
    id: 'scraping',
    slug: 'scrap-hunger',
    image: '/project-scraping.jpg',
    icon: Zap,
    tags: ['Python', 'Web Scraping', 'Data Extraction', 'Streamlit'],
    link: 'https://scrap-hunger.streamlit.app/',
    repo: null,
    featured: false,
    role: 'Data',
    gallery: ['/project-scraping.jpg'],
  },
  {
    id: 'certs',
    slug: 'certificate-automation',
    image: '/project-certs.jpg',
    icon: Bell,
    tags: ['ClickUp', 'Slack', 'Gmail', 'Automation'],
    link: null,
    repo: null,
    featured: false,
    role: 'Automation',
    gallery: ['/project-certs.jpg'],
  },
]

export function getProjectBySlug(slug: string) {
  return projects.find((p) => p.slug === slug)
}

