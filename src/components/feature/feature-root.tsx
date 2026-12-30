import { ReactNode } from "react"

interface FeatureRootProps {
    children: ReactNode
}

export function FeatureRoot ({children}: FeatureRootProps) {
    return (
        <div className=" w-[20rem] sm:w-[60rem] 3xl:w-[80rem] grid grid-cols-5 border sm:border-2 bg-white/10 backdrop-blur-xl 
        dark:bg-slate-900/10 p-3 -translate-y-1/2 rounded shadow-2xl">
            {children}
        </div>
    )
}