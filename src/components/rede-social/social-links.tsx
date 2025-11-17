import { ReactNode } from "react"

interface SocialActionsProps {
  children: ReactNode
  link: string
}

export function SocialLinks({ children, link }: SocialActionsProps) {
  return <a href={link} className="bg-neutral-100 dark:bg-neutral-800 rounded-full p-2" > {children} </a>
}
