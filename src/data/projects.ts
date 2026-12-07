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
    slug: 'belleful',
    name: 'Belleful',
    tagline: 'A web app for buying and selling food',
    description:
      'Belleful is a food marketplace web app that brings food listings and purchasing together in one convenient place.',
    tech: [],
    features: ['Browse food listings', 'Discover food to buy', 'Sell food online'],
    contribution:
      'Created Belleful as a web application for the sale of food.',
    github: '',
    demo: '',
    image: '/project-belleful.svg'
  },
  {
    slug: 'chopbeta',
    name: 'Chopbeta',
    tagline: 'A meal planner made for student life',
    description:
      'Chopbeta helps students plan meals around a busy school schedule with a simple, organized experience.',
    tech: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    features: ['Student-focused meal planning'],
    contribution:
      'Built with Next.js, Node.js, MongoDB, and Tailwind CSS.',
    github: '',
    demo: '',
    image: '/project-chopbeta.svg'
  },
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
    github: '',
    demo: '',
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
    github: '',
    demo: '',
    image: '/project-hiresphere.svg'
  }
]
