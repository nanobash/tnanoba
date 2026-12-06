export type Link = {
  label: string
  href: string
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
}

export const profile: Profile = {
  name: 'Tornike Nanobashvili',
  role: 'Senior Software Engineer',
  tagline: 'I build billing and payment systems that get the numbers right.',
  location: 'Tbilisi, Georgia · Remote',
  openToWork: true,
  links: [
    { label: 'GitHub', href: 'https://github.com/nanobash' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nanobash' },
    { label: 'Stack Overflow', href: 'https://stackoverflow.com/users/nanobash' },
  ],
  stats: [
    { value: '14+', label: 'years of experience' },
    { value: '7', label: 'companies' },
    { value: '4', label: 'countries' },
    { value: 'MSc', label: 'Cyber Security' },
  ],
}
