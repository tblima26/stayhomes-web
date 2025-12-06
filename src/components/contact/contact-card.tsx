import type { ReactNode } from "react"
import { cn } from "@/lib/utils"

interface ContactCardProps {
  children: ReactNode
  className?: string
}

export function ContactCard({ children, className }: ContactCardProps) {
  return (
    <div className={cn("col-span-1 flex flex-col items-center justify-center",className)}>
      {children}
    </div>
  )
}
