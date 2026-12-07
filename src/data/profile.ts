export type LinkIcon = 'github' | 'linkedin' | 'stackoverflow'

export type Link = {
  label: string
  href: string
  icon: LinkIcon
}

export type Stat = {
  value: string
  label: string
}

export type Profile = {
  name: string
  role: string
  tagline: string
  location: string
  openToWork: boolean
  links: Link[]
  stats: Stat[]
  summary: string[]
  waysOfWorking: string[]
  email: string
  contact: {
    heading: string
    note: string
  }
}

export const profile: Profile = {
  name: 'Tornike Nanobashvili',
  role: 'Senior Software Engineer',
  tagline:
    '14 years engineering the systems where money moves: billing and subscriptions, payments, and cryptocurrency wallets, built end to end.',
  location: 'Tbilisi, Georgia · Remote',
  openToWork: true,
  links: [
    { label: 'GitHub', href: 'https://github.com/nanobash', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nanobash', icon: 'linkedin' },
    {
      label: 'Stack Overflow',
      href: 'https://stackoverflow.com/users/nanobash',
      icon: 'stackoverflow',
    },
  ],
  stats: [
    { value: '14+', label: 'years of experience' },
    { value: '7', label: 'companies' },
    { value: '4', label: 'countries' },
    { value: 'MSc', label: 'Cyber Security' },
  ],
  summary: [
    "I'm a senior software engineer with 14 years of full-stack experience, specialising in payments, billing and fintech. Most recently I was on the Orders & Subscriptions team at Rebilly, delivering subscription lifecycle features end to end on a multi-tenant SaaS billing platform, from REST API design to production, including proration, trials, coupons and multi-currency billing.",
    'I build backends in PHP/Symfony/Laravel, Go and Python, and frontends in React and Vue.js. My MSc in Cyber Security gives me a security-first mindset in design and code review, and I use AI-assisted development tools daily without compromising on quality.',
  ],
  waysOfWorking: ['Shape Up', 'Scrum', 'Kanban', 'Jira', 'Git (Gitflow)'],
  email: 'tnanobashvili92@gmail.com',
  contact: {
    heading: "Let's build something reliable",
    note: 'Open to senior full-stack and backend roles, remote or in Tbilisi, Georgia. The quickest way to reach me is by email or LinkedIn.',
  },
}
