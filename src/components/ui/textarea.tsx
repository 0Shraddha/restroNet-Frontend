import * as React from "react"

import { cn } from "../../lib/utils"

const Textarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentProps<"textarea">
>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      data-slot="textarea"
      className={cn(
        "placeholder:text-gray-400 border-gray-200 flex field-sizing-content min-h-24 w-full rounded-lg border bg-white px-4 py-3 text-base shadow-sm transition-all duration-200 outline-none hover:border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:bg-white disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50 aria-invalid:ring-red-500/20 aria-invalid:border-red-500 aria-invalid:focus:ring-red-500/30 md:text-sm",
        className
      )}
      {...props}
    />
  )
})

Textarea.displayName = "Textarea"

export { Textarea }
