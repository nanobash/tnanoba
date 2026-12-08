import { skillGroups } from '../data/skills'
import { Section } from './Section'
import { CopyTag } from './CopyTag'

export function Skills() {
  return (
    <Section id="skills" number="03" title="Skills">
      <dl className="divide-y divide-line">
        {skillGroups.map((group) => (
          <div key={group.title} className="grid gap-3 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
            <dt className="pt-1 text-sm text-subtle">{group.title}</dt>

            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <CopyTag value={skill} />
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
