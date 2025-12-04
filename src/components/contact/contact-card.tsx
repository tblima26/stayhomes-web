import type { ReactNode } from "react"

interface ContactCardProps {
  children: ReactNode
}

export function ContactCard({ children }: ContactCardProps) {
  return <div>{children}</div>
}