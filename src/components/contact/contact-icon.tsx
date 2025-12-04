import type { ReactNode } from "react"

interface ContactIconProps {
  children: ReactNode
}

export function ContactIcon({ children }: ContactIconProps) {
  return <div>{children}</div>
}