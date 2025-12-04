import type { ReactNode } from "react"

interface ContactRootProps {
  children: ReactNode
}

export function ContactRoot({ children }: ContactRootProps) {
  return (
    <div className="h-[15rem] w-[23rem] sm:w-[45rem] xl:sm:w-[85rem] rounded-2xl overflow-hidden">
      <div className="w-full h-full p-7 bg-amber-900">
      {children}

      </div>
    </div>
  )
}
