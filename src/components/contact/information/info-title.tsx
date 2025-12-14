import type { ReactNode } from "react"

interface InfoTitleProps {
  children: ReactNode
}

export function InfoTitle({ children }: InfoTitleProps) {
  return (
    <div className="w-full flex justify-center xl:justify-start text-xl md:text-2xl xl:text-4xl font-lato">
      {children}
    </div>
  )
}
