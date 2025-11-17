import { ReactNode } from "react"

interface GridSpan1Props {
    children: ReactNode
}

export function GridSpan1 ({children}:GridSpan1Props){
    return(
        <div className="col-span-1">{children}</div>
    )
}