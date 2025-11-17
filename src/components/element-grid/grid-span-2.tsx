import { ReactNode } from "react"

interface GridSpan2Props {
    children: ReactNode
}

export function GridSpan2 ({children}:GridSpan2Props){
    return(
        <div className="col-span-2">{children}</div>
    )
}