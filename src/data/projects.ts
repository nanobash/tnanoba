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
    description: "Website for my family's natural Kvevri winery in Kardenakhi, Kakheti, Georgia",
    tags: ['React', 'TypeScript', 'Next.js', 'Node.js', 'SQLite', 'Telegram', 'Google Analytics'],
    highlights: [
      'Designed and built end to end as the sole developer, with React, TypeScript, Next.js, Node.js, SQLite and Telegram',
      'Integrated Google Analytics 4 to track site traffic and visitor behaviour',
      'Available in Georgian, English and Russian, with a localised URL for every page',
      'Wine catalogue with a page per wine, and international awards linked to their certificates',
      'Pages are pre-rendered and served from a self-hosted Nginx server on Ubuntu',
    ],
  },
]
