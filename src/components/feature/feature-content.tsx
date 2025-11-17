import { ReactNode } from "react"

interface FeatureContentProps {
    children: ReactNode
}

export function FeatureContent ({children}: FeatureContentProps) {
    return (
        <div>
            {children}
        </div>
    )
}