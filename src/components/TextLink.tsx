import type { ReactNode } from 'react'

type TextLinkProps = {
  href: string
  children: ReactNode
  /** Opens in a new tab; set to false for links within the page. */
  external?: boolean
}

export function TextLink({ href, children, external = true }: TextLinkProps) {
  return (
    <a
      href={href}
      {...(external && { target: '_blank', rel: 'noreferrer' })}
      className="underline-offset-4 transition hover:text-accent hover:underline"
    >
      {children}
    </a>
  )
}
