import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react'
import { toast } from '../../lib/toast'
import { cn } from '../../lib/utils'

interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  useEffect(() => {
    return toast.subscribe((message, type) => {
      const id = Math.random().toString(36).substring(7)
      setToasts(prev => [...prev, { id, message, type }])
      
      // Auto dismiss
      setTimeout(() => {
        setToasts(prev => prev.filter(t => t.id !== id))
      }, 5000)
    })
  }, [])

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="fixed  bottom-6 right-6 z-50 flex flex-col gap-3 font-sans pointer-events-none">
      <AnimatePresence mode='popLayout'>
        {toasts.map(t => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            className={cn(
              "pointer-events-auto min-w-[300px] max-w-sm p-4 rounded-2xl shadow-xl border backdrop-blur-xl flex items-start gap-3",
              t.type === 'success' && "bg-emerald-50/90 border-emerald-200 text-emerald-900",
              t.type === 'error' && "bg-rose-50/90 border-rose-200 text-rose-900",
              t.type === 'info' && "bg-slate-50/90 border-slate-200 text-slate-900",
            )}
          >
            <div className="mt-0.5 shrink-0">
               {t.type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-500" />}
               {t.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-500" />}
               {t.type === 'info' && <Info className="w-5 h-5 text-slate-500" />}
            </div>
            <p className="text-sm font-medium leading-tight pt-0.5 flex-1">{t.message}</p>
            <button 
              onClick={() => removeToast(t.id)}
              className="shrink-0 text-current/50 hover:text-current transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
