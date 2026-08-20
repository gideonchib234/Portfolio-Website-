export type Project = {
  slug: string
  name: string
  tagline: string
  description: string
  tech: string[]
  features: string[]
  contribution: string
  github?: string
  demo?: string
  image?: string
}

export const projects: Project[] = [
  {
    slug: 'paypoint',
    name: 'PayPoint',
    tagline: 'Financial management for modern users',
    description:
      'PayPoint helps users track expenses, transfer money, create virtual cards and view transaction history in a single responsive app.',
    tech: ['React', 'Next.js', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    features: ['Expense tracking', 'Transfers', 'Virtual cards', 'Transaction history'],
    contribution:
      'Full-stack implementation: React/Next.js frontend, REST API with Express, and MongoDB data modeling.',
    github: 'https://github.com/gideonchib234',
    demo: '#',
    image: '/project-paypoint.svg'
  },
  {
    slug: 'hiresphere',
    name: 'Hiresphere',
    tagline: 'A modern job portal to connect candidates and employers',
    description:
      'Hiresphere enables job search, profile creation, applications management and job postings with a focus on simple UX and reliable backend workflows.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    features: ['Job search', 'Profiles', 'Application management', 'Job posting'],
    contribution:
      'Implemented frontend components, backend APIs, and application workflows for job application lifecycle.',
    github: 'https://github.com/gideonchib234',
    demo: '#',
    image: '/project-hiresphere.svg'
  }
]
