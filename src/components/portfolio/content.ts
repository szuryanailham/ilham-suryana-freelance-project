export const siteUrl = 'https://www.ilhamsuryana.my.id/'
export const name = 'Ilham Suryana'
export const whatsappUrl = 'https://wa.me/6285853438903'

export function getProjectInquiryUrl(topic = 'proyek saya') {
  const message = `Halo Kak Ilham, saya melihat portofolio Kakak dan ingin berdiskusi tentang ${topic}. Apakah Kakak sedang menerima proyek baru? Kalau iya, informasi apa yang perlu saya siapkan untuk memulai diskusi?`
  return `${whatsappUrl}?text=${encodeURIComponent(message)}`
}
export const specialty = 'Freelance Web Developer & AI Automation'
export const homeDescription =
  'Ilham Suryana builds business websites and custom web apps and helps teams automate repetitive work with AI. Explore selected projects and get in touch.'
export const introduction =
  'I build business websites and custom web apps, and I help teams automate repetitive work with AI. My work includes Artoku, a personal finance app I built and deployed, and backend development for KantorKu HRIS.'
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
    description: 'I developed backend features for two modules in KantorKu HRIS. Task Management helps teams assign work, track progress on a Kanban board, and manage approvals. Exit Interview helps HR teams collect and review feedback during offboarding.',
    href: 'https://hris.kantorku.id/',
  },
  {
    name: 'myartoku — Personal Finance Assistant',
    image: '/images/project/artoku.png',
    stack: 'Spring Boot · Next.js',
    description: 'I designed and built the API and dashboard for a personal finance app. Users can record income and expenses, track savings, and review their spending by category.',
    href: 'https://www.myartoku.com/',
  },
  {
    name: 'Cahaya Waskitha Transport',
    image: '/images/project/cahaya-waskitha/cover.webp',
    stack: 'Car Rental & Tour Website',
    description: 'A business website where travelers can explore car rentals and tour packages in Yogyakarta and contact CW Transport to discuss a booking.',
    href: 'https://www.cahayawaskithajogja.com/',
  },
]
