import { skillGroups } from '../data/skills'
import { Section } from './Section'

export function Skills() {
  return (
    <Section id="skills" number="04" title="Skills">
      <dl className="divide-y divide-slate-200">
        {skillGroups.map((group) => (
          <div key={group.title} className="grid gap-3 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
            <dt className="pt-1 text-sm text-slate-500">{group.title}</dt>

            <dd>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li
                    key={skill.name}
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      skill.core ? 'bg-blue-900 text-white' : 'bg-blue-50 text-blue-900'
                    }`}
                  >
                    {skill.name}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 flex items-center gap-2 text-xs text-slate-500">
        <span className="size-3 rounded-full bg-blue-900" aria-hidden="true" />
        Core stack
      </p>
    </Section>
  )
}
