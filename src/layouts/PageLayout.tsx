import { type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../lib/utils'

interface PageLayoutProps {
  title: string
  description?: string
  children: ReactNode
  rightAction?: ReactNode
  className?: string
  contentClassName?: string
}

export function PageLayout({ 
  title, 
  description, 
  children, 
  rightAction,

  contentClassName
}: PageLayoutProps) {
  return (
    <div className="grid grid-rows-[auto_1fr] h-full w-full overflow-hidden max-w-[1920px] mx-auto bg-slate-50/50">
      
      {/* Header Row with Spacers */}
      <div className="flex w-full pt-8 pb-6 z-10 shrink-0">
          <div className="w-[360px] shrink-0" /> {/* Left Spacer */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex-1 min-w-0 flex items-center justify-between"
          >
              <div>
                <h1 className="text-3xl font-bold tracking-tight text-slate-900">{title}</h1>
                {description && (
                  <p className="text-muted-foreground mt-1">{description}</p>
                )}
              </div>
              {rightAction && (
                <div className="flex items-center gap-3">
                  {rightAction}
                </div>
              )}
          </motion.div>
          <div className="w-[360px] shrink-0" /> {/* Right Spacer */}
      </div>

      {/* Content Row with Spacers */}
      <div className="flex w-full min-h-0 relative pb-32">
        <div className="w-[360px] shrink-0" /> {/* Left Spacer */}
        <div className={cn("flex-1 min-w-0 relative h-full w-full overflow-x-hidden overflow-y-auto", contentClassName)}>
            {children}
        </div>
        <div className="w-[360px] shrink-0" /> {/* Right Spacer */}
      </div>
    </div>
  )
}
