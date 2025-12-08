import { RectangleHorizontal, RectangleVertical, Square } from 'lucide-react'
import { cn } from '../../lib/utils'

export type AspectRatio = '1:1' | '16:9' | '9:16'

export interface GenerationConfig {
  aspectRatio: AspectRatio
  count: number
}

interface GenerationConfigProps {
  config: GenerationConfig
  onConfigChange: (config: GenerationConfig) => void
}

export function GenerationConfigPanel({ config, onConfigChange }: GenerationConfigProps) {
  const ratios: { value: AspectRatio; icon: React.ElementType; label: string }[] = [
    { value: '1:1', icon: Square, label: 'Square' },
    { value: '16:9', icon: RectangleHorizontal, label: 'Landscape' },
    { value: '9:16', icon: RectangleVertical, label: 'Portrait' },
  ]

  return (
    <div className="flex flex-wrap items-center gap-6">
         {/* Aspect Ratio */}
         <div className="flex items-center gap-3">
            <label className="text-xs font-semibold text-muted-foreground">Ratio</label>
            <div className="flex bg-secondary/30 p-1 rounded-lg">
              {ratios.map((ratio) => {
                const Icon = ratio.icon
                const isActive = config.aspectRatio === ratio.value
                return (
                  <button
                    key={ratio.value}
                    onClick={() => onConfigChange({ ...config, aspectRatio: ratio.value })}
                    className={cn(
                      "p-1.5 rounded-md transition-all hover:text-foreground",
                      isActive 
                        ? "bg-white shadow-sm text-foreground" 
                        : "text-muted-foreground"
                    )}
                    title={ratio.label}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                )
              })}
            </div>
         </div>
         
         {/* Count */}
         <div className="flex items-center gap-3">
             <label className="text-xs font-semibold text-muted-foreground">Images</label>
             <div className="flex bg-secondary/30 p-1 rounded-lg">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  className={cn(
                    "w-7 h-7 text-xs font-medium rounded-md transition-all hover:text-foreground",
                    config.count === num
                      ? "bg-white shadow-sm text-foreground"
                      : "text-muted-foreground"
                  )}
                  onClick={() => onConfigChange({ ...config, count: num })}
                >
                  {num}
                </button>
              ))}
            </div>
         </div>
    </div>
  )
}
