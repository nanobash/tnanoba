import { CreditCard, Layers, Repeat, ShieldCheck, type LucideIcon } from 'lucide-react'
import { expertise, type ExpertiseIcon } from '../data/expertise'
import { Section } from './Section'

const icons: Record<ExpertiseIcon, LucideIcon> = {
  billing: Repeat,
  payments: CreditCard,
  fullstack: Layers,
  security: ShieldCheck,
}

export function Expertise() {
  return (
    <Section id="expertise" number="02" title="Expertise">
      <div className="grid gap-4 sm:grid-cols-2">
        {expertise.map((area) => {
          const Icon = icons[area.icon]

          return (
            <article key={area.title} className="rounded-xl border border-slate-200 p-6">
              <Icon className="size-6 text-blue-900" aria-hidden="true" />
              <h3 className="mt-4 font-semibold">{area.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{area.description}</p>
            </article>
          )
        })}
      </div>
    </Section>
  )
}
