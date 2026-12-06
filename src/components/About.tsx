import { profile } from '../data/profile'
import { Section } from './Section'

export function About() {
  return (
    <Section id="about" number="01" title="About">
      <div className="max-w-2xl space-y-4 text-justify text-lg leading-relaxed hyphens-auto text-slate-600">
        {profile.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <p className="mt-6 text-sm text-slate-400">
        Ways of working: {profile.waysOfWorking.join(' · ')}
      </p>
    </Section>
  )
}
