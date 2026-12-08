export type ExpertiseIcon = 'billing' | 'payments' | 'fullstack' | 'security'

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
      'REST APIs specified in OpenAPI (Redocly, Swagger) and tested with Arazzo workflows, shipped with React and Vue.js frontends.',
  },
  {
    icon: 'payments',
    title: 'Payments and fintech',
    description:
      'Stripe integrations, cryptocurrency wallet transaction processing, online credit and high-concurrency top-up systems.',
  },
  {
    icon: 'billing',
    title: 'Billing',
    description:
      'Proration for mid-cycle plan changes, free trials, coupons and multi-currency billing on multi-tenant SaaS platforms.',
  },
  {
    icon: 'security',
    title: 'Security-minded engineering',
    description:
      'An MSc in Cyber Security applied to system design, code review and handling sensitive financial data.',
  },
]
