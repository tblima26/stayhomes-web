import type { ElementType } from "react"

interface ContactIconProps {
  icon: ElementType
}

export function ContactIcon({ icon:Icon }: ContactIconProps) {
  return <Icon className="h-10 w-auto sm:h-12 xl:h-16" />
}