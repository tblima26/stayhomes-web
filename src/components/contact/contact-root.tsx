import type { ReactNode } from "react"

interface ContactRootProps {
  children: ReactNode
}

export function ContactRoot({ children }: ContactRootProps) {
  return <div>{children}</div>
}
