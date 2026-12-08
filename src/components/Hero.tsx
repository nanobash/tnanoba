import { ArrowDown, Download } from 'lucide-react'
import { Fragment } from 'react'
import { profile } from '../data/profile'
import { BrandIcon } from './BrandIcon'
import { ButtonLink } from './ButtonLink'
import { TextLink } from './TextLink'

export function Hero() {
  return (
    <section id="top" className="flex flex-col pt-16 pb-20 sm:pt-24 sm:pb-28">
      {profile.openToWork && (
        <p className="mb-6 inline-flex w-fit items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
          <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
          Open to new roles
        </p>
      )}

      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{profile.name}</h1>

      <p className="mt-3 text-xl font-semibold text-subtle sm:text-2xl">{profile.role}</p>

      <p className="mt-2 text-sm text-subtle">{profile.location}</p>

      <div
        id="about"
        className="mt-8 max-w-2xl space-y-4 text-lg leading-relaxed hyphens-auto text-muted sm:text-justify"
      >
        {profile.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>

      <p className="mt-4 text-sm text-subtle">
        Ways of working:{' '}
        {profile.waysOfWorking.map((way, index) => (
          <Fragment key={way.label}>
            {index > 0 && ' · '}
            <TextLink href={way.href}>{way.label}</TextLink>
            {way.detail && ` (${way.detail})`}
          </Fragment>
        ))}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <ButtonLink href="#contact" variant="primary">
          Get in touch
        </ButtonLink>
        <ButtonLink href="#experience">
          <ArrowDown className="size-4" aria-hidden="true" />
          View experience
        </ButtonLink>
        <ButtonLink href={`${import.meta.env.BASE_URL}${profile.cvFile}`} download={profile.cvFile}>
          <Download className="size-4" aria-hidden="true" />
          Download CV
        </ButtonLink>

        <ul className="flex items-center gap-1 sm:ml-2">
          {profile.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={link.label}
                title={link.label}
                className="block rounded-lg p-2 text-subtle transition hover:text-accent"
              >
                <BrandIcon name={link.icon} />
              </a>
            </li>
          ))}
        </ul>
      </div>

      <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {profile.stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse rounded-lg bg-surface p-4">
            <dt className="text-sm text-subtle">{stat.label}</dt>
            <dd className="text-2xl font-bold">{stat.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
