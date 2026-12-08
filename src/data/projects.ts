export type Project = {
  name: string
  url: string
  description: string
  tags: string[]
  highlights: string[]
}

export const projects: Project[] = [
  {
    name: 'Ghvinobistve',
    url: 'https://ghvinobistve.com',
    description: "Website for my family's natural Kvevri winery in Kardenakhi, Kakheti",
    tags: ['Next.js', 'React', 'Tailwind CSS', 'i18n', 'Nginx'],
    highlights: [
      'Built the site with Next.js, React and Tailwind CSS',
      'Available in Georgian, English and Russian, with a localised URL for every page',
      'Wine catalogue with a page per wine, and international awards linked to their certificates',
      'Pages are pre-rendered and served from a self-hosted Nginx server on Ubuntu',
    ],
  },
]
