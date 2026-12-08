import type { ReactNode } from 'react'

type TextLinkProps = { href: string; children: ReactNode }

export function TextLink({ href, children }: TextLinkProps) {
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
