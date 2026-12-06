import type { ReactNode } from 'react'
import { profile } from '../data/profile'

const year = new Date().getFullYear()

function FooterLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="underline-offset-4 transition hover:text-accent hover:underline"
    >
      {children}
    </a>
  )
}

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-2 px-6 py-8 text-center text-sm text-subtle sm:flex-row sm:text-left">
        <p>
          © {year} {profile.name}
        </p>
        <p>
          Built with <FooterLink href="https://react.dev">React</FooterLink>,{' '}
          <FooterLink href="https://www.typescriptlang.org">TypeScript</FooterLink> and{' '}
          <FooterLink href="https://tailwindcss.com">Tailwind CSS</FooterLink> ·{' '}
          <FooterLink href="https://github.com/nanobash/tnanoba">Source</FooterLink>
        </p>
      </div>
    </footer>
  )
}
