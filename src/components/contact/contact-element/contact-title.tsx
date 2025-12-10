import type { ReactNode } from "react"

interface ContactTitleProps {
  children: ReactNode
}

export function ContactTitle({ children }: ContactTitleProps) {
  return <div className="text-xs sm:text-base xl:text-xl font-lato font-semibold">{children}</div>
}