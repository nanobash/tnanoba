import { GraduationCap, Languages } from 'lucide-react'
import { education, languages } from '../data/education'
import { Section } from './Section'

export function Education() {
  return (
    <Section id="education" number="04" title="Education & Languages">
      <div className="grid gap-10 md:grid-cols-[3fr_2fr] md:gap-12">
        <div>
          <h3 className="mb-5 flex items-center gap-2 font-semibold">
            <GraduationCap className="size-5 text-accent" aria-hidden="true" />
            Education
          </h3>

          <ul className="space-y-6">
            {education.map((item) => (
              <li key={item.field}>
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <p className="font-medium">
                    {item.degree}, {item.field}
                  </p>
                  <p className="shrink-0 font-mono text-sm text-subtle">
                    {item.start} – {item.end}
                  </p>
                </div>
                <p className="mt-1 text-sm text-muted">{item.school}</p>
                {item.details && <p className="mt-1 text-sm text-subtle">{item.details}</p>}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-5 flex items-center gap-2 font-semibold">
            <Languages className="size-5 text-accent" aria-hidden="true" />
            Languages
          </h3>

          <dl className="space-y-4">
            {languages.map((language) => (
              <div key={language.name}>
                <dt className="font-medium">{language.name}</dt>
                <dd className="text-sm text-muted">{language.level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  )
}
