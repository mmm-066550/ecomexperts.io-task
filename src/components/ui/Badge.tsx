import type { ReactNode } from 'react'

export function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-block rounded-card bg-brand px-1.5 py-0.5 text-xs leading-[15px] font-semibold whitespace-nowrap text-white">
      {children}
    </span>
  )
}
