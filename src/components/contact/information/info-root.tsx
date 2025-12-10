import type { ReactNode } from "react"

interface InfoRootProps {
  children: ReactNode
}

export function InfoRoot ({children}:InfoRootProps) {
  return (
  <div className="p-10 h-full flex flex-col gap-9 justify-center items-center md:items-start xl:justify-between text-white"> 
    {children}
  </div>)
}