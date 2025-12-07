import * as React from "react"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { cn } from "../../lib/utils"

interface DialogProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  className?: string
}

export function Dialog({ isOpen, onClose, children, className }: DialogProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />
          
          {/* Dialog Content */}
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none p-4">
             <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 10 }}
                className={cn(
                  "w-full max-w-lg bg-white/90 backdrop-blur-xl border border-white/20 shadow-2xl rounded-3xl pointer-events-auto relative overflow-hidden",
                  className
                )}
             >
                <div className="absolute inset-0 bg-mesh opacity-20 -z-10" />
                <button 
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-full hover:bg-black/5 text-muted-foreground transition-colors"
                >
                    <X className="w-4 h-4" />
                </button>
                {children}
             </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
