import { ChevronDown, ExternalLink } from 'lucide-react'
import { experience, type Job } from '../data/experience'
import { Section } from './Section'
import { CopyTag } from './CopyTag'

const RECENT_COUNT = 3

function JobHeader({ job }: { job: Job }) {
  const meta = [job.legalName, job.location, job.remote && 'Remote', job.description]
    .filter(Boolean)
    .join(' · ')

  return (
    <div>
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
        <h4 className="font-semibold">
          {job.role}{' '}
          {job.url ? (
            <a
              href={job.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-accent hover:underline"
            >
              @ {job.company}
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-accent">@ {job.company}</span>
          )}
        </h4>

        <p className="shrink-0 font-mono text-sm text-subtle">
          {job.start} – {job.end}
        </p>
      </div>

      <p className="mt-1 text-sm text-subtle">{meta}</p>
    </div>
  )
}

function JobDetails({ job }: { job: Job }) {
  return (
    <>
      <ul className="mt-3 flex flex-wrap gap-2">
        {job.tags.map((tag) => (
          <li key={tag}>
            <CopyTag value={tag} />
          </li>
        ))}
      </ul>

      <ul className="mt-4 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
        {job.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </>
  )
}

export function Experience() {
  const recent = experience.slice(0, RECENT_COUNT)
  const earlier = experience.slice(RECENT_COUNT)

  return (
    <Section id="experience" number="02" title="Experience">
      <h3 className="mb-6 text-sm text-subtle">Recent experience</h3>

      <ol className="space-y-12 border-l border-line pl-6">
        {recent.map((job, index) => (
          <li key={`${job.company}-${job.start}`} className="relative">
            <span
              className={`absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-accent ${
                index === 0 ? 'bg-accent' : 'bg-page'
              }`}
            />
            <JobHeader job={job} />
            <JobDetails job={job} />
          </li>
        ))}
      </ol>

      <h3 className="mt-14 mb-4 text-sm text-subtle">Earlier experience</h3>

      <ul className="space-y-3">
        {earlier.map((job) => (
          <li key={`${job.company}-${job.start}`}>
            <details className="group rounded-lg border border-line px-4 py-3">
              <summary className="flex cursor-pointer list-none items-start gap-3 [&::-webkit-details-marker]:hidden">
                <div className="flex-1">
                  <JobHeader job={job} />
                </div>
                <ChevronDown
                  className="mt-1 size-4 shrink-0 text-subtle transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>

              <JobDetails job={job} />
            </details>
          </li>
        ))}
      </ul>
    </Section>
  )
}
