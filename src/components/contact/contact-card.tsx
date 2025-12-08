import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ContactCardProps {
  children: ReactNode
  className?: string
}

export function ContactCard({ children, className }: ContactCardProps) {
  return (
    <div
      className={cn(
        "col-span-1 flex flex-col items-center justify-center md:hover:rounded-2xl gap-4 sm:gap-10 xl:gap-7 transition-all duration-700 md:hover:scale-110",
        className
      )}
    >
      {children}
    </div>
  )
}
