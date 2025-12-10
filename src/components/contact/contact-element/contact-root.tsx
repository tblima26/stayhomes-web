import type { ReactNode } from "react"

interface ContactRootProps {
  children: ReactNode
}

export function ContactRoot({ children }: ContactRootProps) {
  return (
    <div className="h-[15rem] sm:h-[18rem] xl:h-[20rem] w-[23rem] sm:w-[45rem] xl:w-[85rem] 
    shadow-2xl mt-[3rem] border-2">
      <div className="w-full h-full grid grid-cols-3">
      {children}
      </div>
    </div>
  )
}
