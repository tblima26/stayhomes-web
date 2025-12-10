import Link from "next/link"
import type { ElementType, ReactNode } from "react"

interface InfoLinkProps {
  children: ReactNode
  icon: ElementType
  link: string
}

export function InfoLink({ children, icon: Icon, link }: InfoLinkProps) {
  return (
 
    <Link href={link} >
      <div className="flex gap-5 items-center  xl:text-xl">
        <Icon /> {children}
      </div>
    </Link>
  )
}
