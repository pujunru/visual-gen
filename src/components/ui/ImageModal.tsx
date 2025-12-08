import { motion, AnimatePresence } from "framer-motion"
import { X, Download } from "lucide-react"
import { createPortal } from "react-dom"

interface ImageModalProps {
  isOpen: boolean
  onClose: () => void
  imageUrl: string | null
  altText?: string
}

export function ImageModal({ isOpen, onClose, imageUrl, altText }: ImageModalProps) {
  if (!imageUrl) return null

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-md"
          />
          
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", duration: 0.3 }}
            className="relative z-10 w-full max-w-7xl max-h-[90vh] p-4 flex flex-col items-center justify-center outline-none"
            onClick={(e) => e.stopPropagation()} 
          >
             <div className="relative group rounded-xl overflow-hidden shadow-2xl">
                <img 
                    src={imageUrl} 
                    alt={altText || "Full screen view"} 
                    className="max-h-[85vh] w-auto object-contain rounded-xl bg-black/20"
                />
                
                {/* Actions */}
                <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a 
                        href={imageUrl} 
                        download={`generated-image.png`}
                        className="p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm transition-colors"
                        onClick={(e) => e.stopPropagation()}
                        target="_blank"
                        rel="noreferrer"
                    >
                        <Download className="w-5 h-5" />
                    </a>
                    <button 
                        onClick={onClose}
                        className="p-2 rounded-full bg-black/50 hover:bg-black/70 text-white backdrop-blur-sm transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
             </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body
  )
}
