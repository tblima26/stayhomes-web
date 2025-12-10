import type { ReactNode } from "react"

interface ContactDescriptionProps {
  children: ReactNode
}

export function ContactDescription({ children }: ContactDescriptionProps) {
  return <div className="hidden xl:block mx-[3rem] text-center font-poppins">{children}</div>
}