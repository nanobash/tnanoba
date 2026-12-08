import { ExternalLink } from 'lucide-react'
import { projects } from '../data/projects'
import { CopyTag } from './CopyTag'
import { Section } from './Section'

export function Projects() {
  return (
    <Section id="projects" number="03" title="Projects">
      <ul className="space-y-4">
        {projects.map((project) => (
          <li key={project.url} className="rounded-xl border border-line p-6">
            <h3 className="font-semibold">
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-accent hover:underline"
              >
                {project.name}
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </h3>
            <p className="mt-1 text-sm text-subtle">{project.description}</p>

            <ul className="mt-3 flex flex-wrap gap-2">
              {project.tags.map((tag) => (
                <li key={tag}>
                  <CopyTag value={tag} />
                </li>
              ))}
            </ul>

            <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  )
}
