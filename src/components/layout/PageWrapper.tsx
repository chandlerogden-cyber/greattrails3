import { ReactNode } from 'react'

interface PageWrapperProps {
  children: ReactNode
  className?: string
  noPadding?: boolean
}

export function PageWrapper({ children, className = '', noPadding = false }: PageWrapperProps) {
  return (
    <main className={`page-scroll ${noPadding ? '' : 'px-4 pt-4 pb-2 space-y-3'} ${className}`}>
      {children}
    </main>
  )
}
