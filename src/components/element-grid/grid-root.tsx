import { ReactNode } from "react"

interface GridRootProps {
  children: ReactNode
}

export function GridRoot({ children }: GridRootProps) {
  return (
    <div
      className="grid grid-cols-2 gap-5 md:gap-20 sm:gap-12 
  mt-[2rem] sm:mt-[3rem]"
    >
      {children}
    </div>
  )
}
