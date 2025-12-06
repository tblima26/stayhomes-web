import { ReactNode } from "react"

interface GridRootProps {
  children: ReactNode
}

export function GridRoot({ children }: GridRootProps) {
  return (
    <div
      className="grid grid-cols-2 gap-5 notebook:gap-10 md:gap-20 md:gap-12 notebook:gap-6
  mt-[2rem] sm:mt-[3rem]"
    >
      {children}
    </div>
  )
}
