import { skillGroups } from '../data/skills'
import { Section } from './Section'
import { Tag } from './Tag'

export function Skills() {
  return (
    <Section id="skills" number="04" title="Skills">
      <dl className="divide-y divide-line">
        {skillGroups.map((group) => (
          <div key={group.title} className="grid gap-3 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
            <dt className="pt-1 text-sm text-subtle">{group.title}</dt>

            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <Tag highlighted={skill.core}>{skill.name}</Tag>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 flex items-center gap-2 text-xs text-subtle">
        <span className="size-3 rounded-full bg-accent" aria-hidden="true" />
        Core stack
      </p>
    </Section>
  )
}
