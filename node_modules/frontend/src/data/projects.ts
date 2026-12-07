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
    slug: 'Genderize API',
    name: 'Genderize API',
    tagline: 'A Node.js backend for name-based gender estimates',
    description:
      'A backend API built with Node.js that integrates the Genderize service to return a gender estimate from a name. Results are probabilistic and should not be treated as verified gender identity.',
    tech: ['Node.js', 'Genderize API'],
    features: ['Name-based estimate lookup', 'External API integration', 'Structured backend response'],
    contribution:
      'Built a Node.js backend and integrated the Genderize API to provide name-based gender estimates.',
    github: '',
    demo: '',
    image: '/project-genderize-api.svg'
  },
  {
    slug: 'Skillraft',
    name: 'Skillraft',
    tagline: 'A job platform for tech founders and job seekers',
    description:
      'Skillraft connects technology founders looking for employees with tech job seekers exploring both paid roles and volunteer opportunities.',
    tech: [],
    features: ['Founder-to-candidate hiring', 'Paid technology roles', 'Volunteer opportunities'],
    contribution:
      'Built Skillraft for Softspire Technologies, connecting technology founders looking for employees with job seekers exploring paid roles and volunteer opportunities.',
    github: 'https://github.com/vector-360/Skillraft-frontend.git',
    demo: '',
    image: '/project-skillraft.svg'
  },
  {
    slug: 'Jambay',
    name: 'Jambay',
    tagline: 'An event app for tickets, treats, and great nights out',
    description:
      'Jambay brings event ticket booking and confectionery purchases together, so attendees can plan their event and buy treats while they are there.',
    tech: [],
    features: ['Discover events', 'Book event tickets', 'Buy confectioneries during an event'],
    contribution:
      'Built the backend for Jambay, an event app for ticket booking and confectionery purchases during events.',
    github: 'https://github.com/HarlabE/Jambay-Backend.git',
    demo: '',
    image: '/project-jambay.svg'
  },
  {
    slug: 'Chopbeta',
    name: 'Chopbeta',
    tagline: 'A meal planner made for student life',
    description:
      'Chopbeta helps students plan meals around a busy school schedule with a simple, organized experience.',
    tech: ['React', 'Next.js', 'Node.js', 'MongoDB', 'Tailwind CSS'],
    features: ['Student-focused meal planning'],
    contribution:
      'Built with Next.js, Node.js, MongoDB, and Tailwind CSS.',
    github: 'https://github.com/ASAP-GroupHQ/Chopbeta_FE.git',
    demo: 'https://chopbeta-fe.vercel.app/',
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
    github: 'https://github.com/gideonchib234/paypoint.git',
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
    github: 'https://github.com/gideonchib234/Hiresphere-.git',
    demo: 'https://hiresphere-jenw.vercel.app/',
    image: '/project-hiresphere.svg'
  }
]
