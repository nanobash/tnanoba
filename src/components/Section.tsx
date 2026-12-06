import type { ReactNode } from 'react'

type SectionProps = {
  id: string
  number: string
  title: string
  children: ReactNode
}

export function Section({ id, number, title, children }: SectionProps) {
  return (
    <section id={id} className="border-t border-slate-200 py-16">
      <h2 className="mb-8 font-mono text-sm text-blue-900">
        {number} · {title}
      </h2>

      {children}
    </section>
  )
}
