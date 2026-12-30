"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, value, ...props }, ref) => {
  const max = props.maxLength || 100
  const currentLength = value ? value.toString().length : 0

  return (
    <div className="flex flex-col gap-1 w-full">
      <textarea
        ref={ref}
        className={cn(
          "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
          className
        )}
        value={value}
        maxLength={max}
        {...props} // inclui onChange, onBlur do RHF
      />
      <span className="text-xs text-muted-foreground">
        {currentLength} / {max}
      </span>
    </div>
  )
})
Textarea.displayName = "Textarea"

export { Textarea }
