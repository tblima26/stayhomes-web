import type { ReactNode } from "react"

interface ContactRootProps {
  children: ReactNode
}

export function ContactRoot({ children }: ContactRootProps) {
  return (
    <div className="h-[15rem] w-[23rem] sm:w-[45rem] xl:sm:w-[85rem] rounded-2xl overflow-hidden shadow-2xl">
      <div className="w-full h-full grid grid-cols-3">
      {children}

      </div>
    </div>
  )
}
