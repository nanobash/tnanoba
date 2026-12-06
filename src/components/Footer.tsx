import { profile } from '../data/profile'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-2 px-6 py-8 text-sm text-subtle sm:flex-row">
        <p>
          © {year} {profile.name}
        </p>
        <p>
          Built with React, TypeScript and Tailwind CSS ·{' '}
          <a
            href="https://github.com/nanobash/tnanoba"
            target="_blank"
            rel="noreferrer"
            className="underline-offset-4 hover:text-accent hover:underline"
          >
            Source
          </a>
        </p>
      </div>
    </footer>
  )
}
