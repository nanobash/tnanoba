import type { ReactNode } from 'react'

type TagProps = {
  children: ReactNode
}

export function Tag({ children }: TagProps) {
  return (
    <span className="inline-block rounded-full border border-tag-border bg-tag px-5 py-1 text-xs font-medium text-tag-fg transition duration-200 hover:-translate-y-0.5 hover:border-tag-hover-border hover:bg-tag-hover hover:text-tag-hover-fg hover:shadow-md hover:shadow-tag-glow motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {children}
    </span>
  )
}
