export type SkillGroup = {
  title: string
  skills: string[]
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Languages',
    skills: ['PHP', 'TypeScript / JavaScript', 'Python', 'Go'],
  },
  {
    title: 'Backend',
    skills: [
      'Symfony',
      'Laravel',
      'Doctrine ORM',
      'Eloquent',
      'Node.js',
      'FastAPI',
      'Flask',
      'SQLAlchemy',
      'Gin',
    ],
  },
  {
    title: 'Frontend',
    skills: [
      'React',
      'Vue 3',
      'Pinia',
      'Nuxt',
      'Redux',
      'Next.js',
      'Vite',
      'Webpack',
      'Babel',
      'HTML5',
      'CSS3 / Sass / Less / Tailwind CSS',
    ],
  },
  {
    title: 'Testing',
    skills: ['PHPUnit', 'pytest', 'Jest / Vitest', 'go test', 'TDD', 'BDD'],
  },
  {
    title: 'Data',
    skills: ['MySQL', 'PostgreSQL', 'SQLite', 'MongoDB', 'Redis', 'Elasticsearch'],
  },
  {
    title: 'APIs & architecture',
    skills: [
      'REST',
      'OpenAPI',
      'Swagger',
      'Arazzo',
      'JSON-RPC',
      'XML-RPC',
      'SOAP',
      'Webhooks',
      'DDD',
      'SOLID',
    ],
  },
  {
    title: 'Domain',
    skills: [
      'Multi-tenant SaaS',
      'Billing',
      'Proration, trials & coupons',
      'Payment gateway integrations',
      'Integrations with third-party services',
      'Blockchain',
      'Insurance platforms',
      'KYC & AML',
      'High-concurrency top-up systems',
      'Admin panels & dashboards',
    ],
  },
  {
    title: 'Cloud & DevOps',
    skills: [
      'AWS',
      'GCP',
      'Docker',
      'Kubernetes',
      'Helm',
      'Terraform',
      'CI/CD',
      'GitHub Actions',
      'GitLab CI',
      'Linux',
      'Nginx',
      'Apache',
    ],
  },
  {
    title: 'Observability',
    skills: ['Prometheus', 'Grafana', 'Datadog', 'Graylog', 'Sentry'],
  },
  {
    title: 'AI tooling',
    skills: [
      'Claude Code',
      'Codex',
      'Cursor',
      'GitHub Copilot',
      'Claude',
      'ChatGPT',
      'Gemini',
      'Grok',
    ],
  },
  {
    title: 'Ways of working',
    skills: ['Shape Up', 'Scrum', 'Kanban', 'Jira', 'Git', 'Gitflow'],
  },
]
