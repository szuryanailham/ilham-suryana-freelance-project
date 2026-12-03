export const name = 'Ilham Suryana'
export const specialty = 'Freelance Web Development & AI Automation'
export const introduction =
  'I build websites and web apps for businesses and help them automate repetitive work with AI. I bring 3 years of software development experience, including building and deploying Artoku, a personal finance app.'
export const portrait = '/images/hero-profile/ilham-suryana.webp'

interface Experience {
  role: string
  company: string
  period?: string
  description: string
}

export const experience: Experience[] = [
  {
    role: 'Backend Developer',
    company: 'PT Sejutacita Anak Muda Indonesia',
    period: 'Feb 2026 – Nov 2026',
    description: 'Delivered Task Management and Employee Exit Interview for a multi-tenant HR platform serving 50+ companies. Developed and maintained five Go microservices.',
  },
  {
    role: 'Founder & Software Engineer',
    company: 'Artoku',
    description: 'Built and deployed a personal finance assistant with Java 21, Spring Boot, PostgreSQL, and Next.js.',
  },
  {
    role: 'Fullstack Developer',
    company: 'CV Cahaya Waskitha Yogyakarta',
    description: 'Built and maintained websites, landing pages, and content management systems with WordPress, Laravel, and Next.js.',
  },
  {
    role: 'Fullstack Developer',
    company: 'Ruang Edit',
    description: 'Worked with the founder to build a learning management system for editing classes.',
  },
  {
    role: 'Backend Developer Intern',
    company: 'PT Wesclic Neoteach Indonesia',
    period: 'Oct 2024 – Jan 2025',
    description: 'Developed features for SUMU Dashboard and Zendo with Laravel and Express.js, and helped resolve production issues.',
  },
]

export const projects = [
  {
    name: 'KantorKu HRIS — Task Management & Exit Interview',
    image: '/images/project/kantorku.png',
    stack: 'Go · PostgreSQL',
    description: 'Two modules for a multi-tenant HR platform. Task Management supports task assignment, approvals, and Kanban tracking. Exit Interview lets HR teams collect and review employee feedback during offboarding.',
    href: 'https://hris.kantorku.id/',
  },
  {
    name: 'myartoku — Personal Finance Assistant',
    image: '/images/project/artoku.png',
    stack: 'Spring Boot · Next.js',
    description: 'A personal finance app for recording income and expenses, tracking savings, and reviewing spending by category.',
    href: 'https://www.myartoku.com/',
  },
  {
    name: 'Cahaya Waskitha Transport',
    image: '/images/project/cahaya-waskitha/cover.webp',
    stack: 'Car Rental & Tour Website',
    description: 'A website for car rentals and tour packages in Yogyakarta. Visitors can browse available services and contact CW Transport to book.',
    href: 'https://www.cahayawaskithajogja.com/',
  },
]

export const posts = [
  {
    slug: 'getting-started-with-ai-automation',
    title: 'Getting Started with AI Automation',
    image: '/images/blog/blog_4.jpg',
    date: '2026-11-18',
    category: 'AI Automation',
    excerpt: 'Start with one repetitive task and build a workflow you can measure and improve.',
    body: 'Pick a task with clear inputs and a predictable output, such as sorting incoming requests. Try the workflow on past examples, check the results by hand, and route low-confidence cases to a person for review. Track time saved and review effort together.',
  },
  {
    slug: 'building-scalable-backend-applications',
    title: 'Building Scalable Backend Applications',
    image: '/images/blog/blog_5.jpg',
    date: '2026-11-04',
    category: 'Backend Development',
    excerpt: 'Measure how your backend behaves under load before changing its architecture.',
    body: 'Start by measuring latency and error rates for your busiest endpoints. If database queries dominate response time, inspect query plans and verify the effect of any index changes with a load test. Move slow work to a queue when callers can get their results asynchronously.',
  },
]
