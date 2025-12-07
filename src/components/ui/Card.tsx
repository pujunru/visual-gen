import { type HTMLAttributes, forwardRef } from 'react'
import { cn } from '../../lib/utils'

const Card = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn(
        "rounded-2xl border border-white/20 bg-white/70 backdrop-blur-md shadow-soft",
        className
      )}
      {...props}
    />
  )
)
Card.displayName = "Card"

export { Card }
