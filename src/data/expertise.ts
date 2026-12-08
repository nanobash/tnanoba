export type ExpertiseIcon = 'billing' | 'payments' | 'fullstack' | 'insurance' | 'security'

export type ExpertiseArea = {
  icon: ExpertiseIcon
  title: string
  description: string
}

export const expertise: ExpertiseArea[] = [
  {
    icon: 'fullstack',
    title: 'Full-stack delivery',
    description:
      'PHP, Node.js, Go and Python backends, React and Vue.js frontends, and OpenAPI REST APIs (Redocly, Swagger) tested with Arazzo.',
  },
  {
    icon: 'payments',
    title: 'Payments and fintech',
    description:
      'Stripe integrations, cryptocurrency transactions, online credit and high-concurrency top-up systems.',
  },
  {
    icon: 'billing',
    title: 'Billing',
    description:
      'Proration for mid-cycle plan changes, free trials, coupons and multi-currency billing on multi-tenant SaaS platforms.',
  },
  {
    icon: 'insurance',
    title: 'Insurance platforms',
    description:
      'Managing General Agent (MGA) insurance systems at Insly, with Stripe payments and PHP, Node.js, Python and Go services.',
  },
  {
    icon: 'security',
    title: 'Security-minded engineering',
    description:
      'An MSc in Cyber Security that shapes my everyday engineering practice — from designing secure and resilient systems to writing maintainable code, conducting thorough code reviews, identifying potential vulnerabilities, and building software with security, reliability, and data protection in mind.',
  },
]
