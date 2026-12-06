import { ChevronDown, ExternalLink } from 'lucide-react'
import { experience, type Job } from '../data/experience'
import { Section } from './Section'

const RECENT_COUNT = 3

function JobHeader({ job }: { job: Job }) {
  const meta = [job.legalName, job.location, job.remote && 'Remote', job.description]
    .filter(Boolean)
    .join(' · ')

  return (
    <div>
      <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
        <h3 className="font-semibold">
          {job.role}{' '}
          {job.url ? (
            <a
              href={job.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-blue-900 hover:underline"
            >
              @ {job.company}
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-blue-900">@ {job.company}</span>
          )}
        </h3>

        <p className="shrink-0 font-mono text-sm text-slate-500">
          {job.start} – {job.end}
        </p>
      </div>

      <p className="mt-1 text-sm text-slate-500">{meta}</p>
    </div>
  )
}

function JobDetails({ job }: { job: Job }) {
  return (
    <>
      <ul className="mt-3 flex flex-wrap gap-2">
        {job.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full bg-blue-50 px-3 py-0.5 text-xs font-medium text-blue-900"
          >
            {tag}
          </li>
        ))}
      </ul>

      <ul className="mt-4 list-disc space-y-1.5 pl-5 text-slate-600 marker:text-blue-900">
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
    <Section id="experience" number="03" title="Experience">
      <ol className="space-y-12 border-l border-slate-200 pl-6">
        {recent.map((job, index) => (
          <li key={`${job.company}-${job.start}`} className="relative">
            <span
              className={`absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-blue-900 ${
                index === 0 ? 'bg-blue-900' : 'bg-white'
              }`}
            />
            <JobHeader job={job} />
            <JobDetails job={job} />
          </li>
        ))}
      </ol>

      <p className="mt-14 mb-4 text-sm text-slate-500">Earlier experience</p>

      <ul className="space-y-3">
        {earlier.map((job) => (
          <li key={`${job.company}-${job.start}`}>
            <details className="group rounded-lg border border-slate-200 px-4 py-3">
              <summary className="flex cursor-pointer list-none items-start gap-3 [&::-webkit-details-marker]:hidden">
                <div className="flex-1">
                  <JobHeader job={job} />
                </div>
                <ChevronDown
                  className="mt-1 size-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180"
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
