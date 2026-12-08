import { profile } from '../data/profile'
import { TextLink } from './TextLink'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-between gap-2 px-6 py-8 text-center text-sm text-subtle sm:flex-row sm:text-left">
        <p>
          © {year}{' '}
          <TextLink href="#top" external={false}>
            {profile.name}
          </TextLink>
        </p>
        <p>
          Built with <TextLink href="https://react.dev">React</TextLink>,{' '}
          <TextLink href="https://www.typescriptlang.org">TypeScript</TextLink> and{' '}
          <TextLink href="https://tailwindcss.com">Tailwind CSS</TextLink> ·{' '}
          <TextLink href="https://github.com/nanobash/tnanoba">Source</TextLink>
        </p>
      </div>
    </footer>
  )
}
