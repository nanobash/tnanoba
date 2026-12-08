import { Download, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { BrandIcon } from './BrandIcon'
import { ButtonLink } from './ButtonLink'
import { Section } from './Section'

export function Contact() {
  return (
    <Section id="contact" number="06" title="Contact">
      <div className="rounded-2xl bg-surface px-6 py-10 text-center sm:px-10 sm:py-14">
        <p className="text-2xl font-bold tracking-tight sm:text-3xl">{profile.contact.heading}</p>
        <p className="mx-auto mt-3 max-w-md text-muted">{profile.contact.note}</p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <ButtonLink href={`mailto:${profile.email}`} variant="primary">
            <Mail className="size-4" aria-hidden="true" />
            Email me
          </ButtonLink>

          {profile.links.map((link) => (
            <ButtonLink key={link.href} href={link.href} external>
              <BrandIcon name={link.icon} className="size-4" />
              {link.label}
            </ButtonLink>
          ))}
        </div>

        <p className="mt-6 flex flex-col items-center gap-2 font-mono text-sm text-subtle sm:flex-row sm:justify-center sm:gap-3">
          <a
            href={`mailto:${profile.email}`}
            className="underline-offset-4 transition hover:text-accent hover:underline"
          >
            {profile.email}
          </a>
          <span aria-hidden="true" className="hidden sm:inline">
            ·
          </span>
          <a
            href={`${import.meta.env.BASE_URL}${profile.cvFile}`}
            download={profile.cvFile}
            className="inline-flex items-center gap-1.5 underline-offset-4 transition hover:text-accent hover:underline"
          >
            <Download className="size-3.5" aria-hidden="true" />
            Download CV (PDF)
          </a>
        </p>
      </div>
    </Section>
  )
}
