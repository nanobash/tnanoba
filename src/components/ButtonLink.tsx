import type { ReactNode } from 'react'

type ButtonLinkProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary'
  external?: boolean
  /** Downloads the linked file under this name instead of opening it. */
  download?: string
}

const variants = {
  primary: 'bg-accent text-on-accent hover:opacity-90',
  secondary: 'border border-line text-fg hover:border-accent hover:text-accent',
}

export function ButtonLink({
  href,
  children,
  variant = 'secondary',
  external,
  download,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      download={download}
      className={`inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${variants[variant]}`}
    >
      {children}
    </a>
  )
}
