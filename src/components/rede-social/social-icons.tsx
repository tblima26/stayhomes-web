import { ElementType } from "react"

interface SocialIconsProps {
    icon: ElementType
}

export function SocialIcons ({icon: Icon}: SocialIconsProps) {
    return (
        <Icon className="text-neutral-600 dark:text-neutral-400"/>
    )
}