import type { ReactNode } from "react"

interface ContactTitleProps {
  children: ReactNode
}

export function ContactTitle({ children }: ContactTitleProps) {
  return <div>{children}</div>
}