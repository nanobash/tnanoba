import type { ReactNode } from 'react'

type TagProps = {
  children: ReactNode
}

export function Tag({ children }: TagProps) {
  return (
    <span className="inline-block rounded-full bg-accent-soft px-5 py-1 text-xs font-medium text-accent transition duration-200 hover:-translate-y-0.5 hover:bg-accent hover:text-on-accent hover:shadow-md hover:shadow-accent/20 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {children}
    </span>
  )
}
