import type { ReactNode } from 'react'

type TagProps = {
  children: ReactNode
  highlighted?: boolean
}

export function Tag({ children, highlighted = false }: TagProps) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
        highlighted ? 'bg-accent text-on-accent' : 'bg-accent-soft text-accent'
      }`}
    >
      {children}
    </span>
  )
}
