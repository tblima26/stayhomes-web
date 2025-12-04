import type { ReactNode } from "react"

interface ContactDescriptionProps {
  children: ReactNode
}

export function ContactDescription({ children }: ContactDescriptionProps) {
  return <div>{children}</div>
}