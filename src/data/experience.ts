export type Job = {
  role: string
  company: string
  legalName?: string
  url?: string
  location: string
  remote?: boolean
  start: string
  end: string
  description: string
  tags: string[]
  highlights: string[]
}

export const experience: Job[] = [
  {
    role: 'Senior Full Stack Developer',
    company: 'Rebilly',
    legalName: 'Rebilly Inc.',
    url: 'https://www.rebilly.com',
    location: 'Austin, TX, USA',
    remote: true,
    start: 'Jan 2022',
    end: 'Oct 2026',
    description: 'Fintech, payment and billing systems',
    tags: ['Fintech', 'Billing', 'Payments', 'KYC', 'PHP', 'TypeScript', 'Vue.js', 'Python'],
    highlights: [
      'Owned core subscription lifecycle features end to end on a multi-tenant SaaS billing platform, from design to production, as part of the Orders & Subscriptions team',
      'Implemented proration for mid-cycle plan changes, keeping billing accurate across billing periods and currencies',
      'Built free trials, coupons and discounts, giving merchants flexible pricing options',
      'Designed and extended REST API endpoints for orders and subscriptions, documented with OpenAPI',
      'Delivered Vue.js frontend features for orders and subscriptions, shipping changes across both API and UI',
      'Maintained supporting services written in Python alongside the core billing platform',
    ],
  },
  {
    role: 'Senior Software Engineer',
    company: 'Paxful',
    legalName: 'Peaceful Tech OÜ',
    url: 'https://paxful.com',
    location: 'Tallinn, Estonia',
    start: 'Jul 2020',
    end: 'Dec 2021',
    description: 'P2P cryptocurrency marketplace / financial services',
    tags: ['Fintech', 'Crypto', 'Wallet', 'PHP', 'Python', 'Go', 'Node.js'],
    highlights: [
      'Owned projects end to end on the cryptocurrency wallet team, from requirements to production',
      'Developed blockchain transaction processing features for the wallet',
      'Built internal tools and services in Python, Go and Node.js, and contributed to R&D initiatives',
      'Maintained and evolved the existing PHP core platform alongside new feature work',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Insly',
    legalName: 'Insly LLC',
    url: 'https://insly.com',
    location: 'Tallinn, Estonia',
    start: 'Sep 2017',
    end: 'Jun 2020',
    description: 'Insurance broker software',
    tags: ['Insurance', 'PHP', 'JavaScript', 'Vue.js', 'Python', 'Go', 'Node.js'],
    highlights: [
      'Developed new Managing General Agent (MGA) insurance systems',
      'Integrated Stripe payments into the insurance platform',
      'Developed supporting services in Python, Go and Node.js alongside the core insurance platform',
      'Maintained and extended the legacy core codebase, analysing requirements and resolving defects',
    ],
  },
  {
    role: 'Software Developer',
    company: 'I-Sepp',
    legalName: 'I-Sepp LLC',
    url: 'https://aire.opera.ee',
    location: 'Tallinn, Estonia',
    start: 'Aug 2016',
    end: 'Aug 2017',
    description: 'Theatre planning and management system',
    tags: ['Theatre', 'Admin Panel', 'PHP', 'JavaScript', 'Omniva', 'Integrations', 'TDD'],
    highlights: [
      'Developed and maintained features of the theatre planning and management system',
      'Integrated third-party services such as Directo and Omniva',
      'Built features test-first using Test-Driven Development (TDD)',
      'Analysed requirements and verified delivered functionality through testing',
    ],
  },
  {
    role: 'Team Lead, Senior Developer',
    company: 'CreditBet',
    legalName: 'CreditBet Ltd',
    url: 'https://creditbet.ge',
    location: 'Tbilisi, Georgia',
    start: 'May 2014',
    end: 'Oct 2016',
    description: 'Financial institution',
    tags: ['Team lead', 'Fintech', 'Credit', 'Billing', 'PHP', 'JavaScript', 'Integrations'],
    highlights: [
      'Built an online credit system from scratch',
      'Built a billing and top-up system that handled high-concurrency transactions reliably',
      'Integrated third-party services, including Creditinfo verification and user authentication',
      'Built a back-office content management system (CMS)',
      'Led development of new features that improved system productivity',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'Adjarabet.kz',
    location: 'Almaty, Kazakhstan',
    remote: true,
    start: 'Aug 2014',
    end: 'Feb 2015',
    description: 'European bookmaker company in Kazakhstan',
    tags: ['Team lead', 'CMS', 'Reporting', 'Business Intelligence'],
    highlights: [
      'Configured and supported the LAMP server environment',
      'Developed a content management system (CMS)',
      'Built editable reports and charts for the business',
      'Implemented new features and maintained the existing codebase',
    ],
  },
  {
    role: 'Backend Developer',
    company: 'InnoTec',
    legalName: 'InnoTec LLC',
    url: 'https://innotec.ge',
    location: 'Tbilisi, Georgia',
    start: 'Oct 2012',
    end: 'Jul 2013',
    description: 'Billing systems',
    tags: ['Billing', 'CMS', 'PHP', 'JavaScript', 'Integrations'],
    highlights: [
      'Developed the content management system (CMS) for a billing project in Istanbul',
      'Contributed to the development and transformation of the billing system',
      'Improved CMS performance and security',
      'Monitored and supported the system in production',
    ],
  },
]
