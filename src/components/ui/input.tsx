import * as React from "react"
import { cn } from "../../lib/utils"

const Input = React.forwardRef<HTMLInputElement, React.ComponentProps<"input">>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        ref={ref}
        type={type}
        data-slot="input"
        className={cn(
          "file:text-gray-900 placeholder:text-gray-400 selection:bg-orange-100 selection:text-orange-900 border-gray-200 flex h-11 w-full min-w-0 rounded-lg border bg-white px-4 py-2.5 text-base shadow-sm transition-all duration-200 outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:bg-gray-50 md:text-sm",
          "hover:border-gray-300 focus:border-orange-500 focus:ring-2 focus:ring-orange-500/20 focus:bg-white",
          "aria-invalid:ring-red-500/20 aria-invalid:border-red-500 aria-invalid:focus:ring-red-500/30",
          className
        )}
        {...props}
        />
    )
  }
)

Input.displayName = "Input"

export { Input }
