export type Skill = {
  name: string
  core?: boolean
}

export type SkillGroup = {
  title: string
  skills: Skill[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    skills: [
      { name: 'PHP', core: true },
      { name: 'TypeScript', core: true },
      { name: 'Python', core: true },
      { name: 'Go', core: true },
      { name: 'JavaScript', core: true },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Symfony', core: true },
      { name: 'Laravel', core: true },
      { name: 'Doctrine ORM' },
      { name: 'Eloquent' },
      { name: 'Node.js' },
      { name: 'FastAPI' },
      { name: 'Flask' },
      { name: 'SQLAlchemy' },
      { name: 'Gin' },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'React', core: true },
      { name: 'Vue 3', core: true },
      { name: 'Pinia' },
      { name: 'Nuxt' },
      { name: 'Redux' },
      { name: 'Next.js' },
      { name: 'Vite' },
      { name: 'Webpack' },
      { name: 'Babel' },
      { name: 'HTML5' },
      { name: 'CSS3 / Sass / Less' },
    ],
  },
  {
    title: 'Testing',
    skills: [
      { name: 'PHPUnit' },
      { name: 'pytest' },
      { name: 'Jest / Vitest' },
      { name: 'go test' },
      { name: 'TDD' },
      { name: 'BDD' },
    ],
  },
  {
    title: 'Data',
    skills: [
      { name: 'MySQL' },
      { name: 'PostgreSQL' },
      { name: 'MongoDB' },
      { name: 'Redis' },
      { name: 'Elasticsearch' },
    ],
  },
  {
    title: 'APIs & architecture',
    skills: [
      { name: 'REST' },
      { name: 'OpenAPI' },
      { name: 'Arazzo' },
      { name: 'JSON-RPC' },
      { name: 'XML-RPC' },
      { name: 'SOAP' },
      { name: 'Webhooks' },
      { name: 'DDD' },
      { name: 'SOLID' },
    ],
  },
  {
    title: 'Domain',
    skills: [
      { name: 'Multi-tenant SaaS' },
      { name: 'Subscription billing' },
      { name: 'Proration, trials & coupons' },
      { name: 'Stripe' },
      { name: 'Blockchain transactions' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      { name: 'AWS' },
      { name: 'GCP' },
      { name: 'Docker' },
      { name: 'Kubernetes' },
      { name: 'Helm' },
      { name: 'Terraform' },
      { name: 'GitHub Actions' },
      { name: 'GitLab CI' },
      { name: 'Linux' },
      { name: 'Nginx' },
      { name: 'Apache' },
    ],
  },
  {
    title: 'Observability',
    skills: [
      { name: 'Prometheus' },
      { name: 'Grafana' },
      { name: 'Datadog' },
      { name: 'Graylog' },
      { name: 'Sentry' },
    ],
  },
  {
    title: 'AI tooling',
    skills: [
      { name: 'Claude Code' },
      { name: 'Cursor' },
      { name: 'GitHub Copilot' },
      { name: 'Claude' },
      { name: 'ChatGPT' },
      { name: 'Gemini' },
      { name: 'Grok' },
    ],
  },
]
