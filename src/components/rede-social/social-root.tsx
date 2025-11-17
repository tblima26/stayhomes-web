import { ReactNode } from "react"

interface SocialRootProps {
    children: ReactNode
}

export function SocialRoot ({children}: SocialRootProps) {
    return (
        <div className=" w-auto flex gap-1 sm:gap-3">
            {children}
        </div>
    )
}