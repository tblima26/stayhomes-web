import { ReactNode } from "react"

interface GridRootProps {
  children: ReactNode
  className?: string
}

export function GridRoot({ children, className }: GridRootProps) {
  return (
    <div
      className={[
        "grid grid-cols-2 gap-5 notebook:gap-10 md:gap-20 md:gap-12 notebook:gap-6 mt-[2rem] sm:mt-[3rem]",
        "w-full 3xl:max-w-[110rem] 3xl:mx-auto",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </div>
  )
}
