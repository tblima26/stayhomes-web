import { ElementType } from "react"

interface FeatureIconProps {
    icon: ElementType
}

export function FeatureIcon ({icon: Icon}: FeatureIconProps) {
    return (
        <div className="p-2">
            <Icon className="w-6 sm:w-10 h-auto"/>
        </div>
    )
}