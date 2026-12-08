export type LinkIcon = 'github' | 'linkedin' | 'stackoverflow'

export type Link = {
  label: string
  href: string
  icon: LinkIcon
}

export type ExternalLink = {
  label: string
  href: string
}

export type WayOfWorking = ExternalLink & {
  detail?: string
}

export type Stat = {
  value: string
  label: string
}

export type Profile = {
  name: string
  role: string
  location: string
  openToWork: boolean
  links: Link[]
  stats: Stat[]
  summary: string[]
  waysOfWorking: WayOfWorking[]
  email: string
  /** PDF version of the CV in public/, without the phone number. */
  cvFile: string
  contact: {
    heading: string
    note: string
  }
}

export const profile: Profile = {
  name: 'Tornike Nanobashvili',
  role: 'Senior Software Engineer',
  location: 'Tbilisi, Georgia · Remote',
  openToWork: true,
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nanobash', icon: 'linkedin' },
    { label: 'GitHub', href: 'https://github.com/nanobash', icon: 'github' },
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
    "I'm a senior software engineer with 14 years of full-stack experience, specialising in payments, billing and fintech. Most recently, I worked on the Billing team at Rebilly, building and delivering end-to-end subscription lifecycle capabilities for a multi-tenant SaaS platform, spanning REST API design, implementation, and production delivery, including proration, trials, coupons, and multi-currency payments.",
    'I build backends in PHP/Symfony/Laravel, Node.js, Go and Python, and frontends in React and Vue.js. My MSc in Cyber Security gives me a security-first mindset in design and code review, and I use AI-assisted development tools daily without compromising on quality.',
  ],
  waysOfWorking: [
    { label: 'Shape Up', href: 'https://basecamp.com/shapeup' },
    { label: 'Scrum', href: 'https://scrumguides.org' },
    { label: 'Kanban', href: 'https://kanban.university' },
    { label: 'Jira', href: 'https://www.atlassian.com/software/jira' },
    {
      label: 'Git',
      href: 'https://git-scm.com',
      detail: 'Gitflow',
    },
  ],
  email: 'tnanobashvili92@gmail.com',
  cvFile: 'Tornike_Nanobashvili_CV.pdf',
  contact: {
    heading: "Let's build something reliable",
    note: 'Open to senior full-stack and backend roles, remote or in Tbilisi, Georgia. The quickest way to reach me is by email or LinkedIn.',
  },
}
