import type { ReactNode } from "react";

interface InfoSocialGroupProps {
  children: ReactNode
}

export function InfoSocialGroup ({children}: InfoSocialGroupProps) {
  return(
    <div className="flex items-center gap-1">{children}</div>
  )
}