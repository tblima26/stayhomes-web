import type { ReactNode } from "react"

interface ContactTitleProps {
  children: ReactNode
}

export function ContactTitle({ children }: ContactTitleProps) {
  return <div className="text-xs sm:text-xl xl:text-2xl font-cinzel font-semibold">{children}</div>
}