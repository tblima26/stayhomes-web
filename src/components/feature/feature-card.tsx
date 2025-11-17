import { ReactNode } from "react"

interface FeatureCardProps {
    children: ReactNode
}

export function FeatureCard ({children}: FeatureCardProps) {
    return (
        <div className="col-span-1 flex flex-col items-center justify-center p-2">
            {children}
        </div>
    )
}