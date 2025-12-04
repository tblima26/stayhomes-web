import type { ReactNode } from "react"

interface ContactCardProps {
  children: ReactNode
}

export function ContactCard({ children }: ContactCardProps) {
  return (<div className="col-span-1">{children}</div>)
}