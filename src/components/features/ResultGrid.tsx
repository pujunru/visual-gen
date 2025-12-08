import { Download, Share2, Maximize2 } from 'lucide-react'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { useState } from 'react'
import { ImageModal } from '../ui/ImageModal'

interface ResultGridProps {
  results: string[]
  isLoading: boolean
  count: number 
}

export function ResultGrid({ results, isLoading, count }: ResultGridProps) {
  const [viewingImage, setViewingImage] = useState<string | null>(null)
  
  const skeletons = Array(count).fill(0)
  const displayItems = isLoading ? skeletons : results

  if (!isLoading && results.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center text-muted-foreground border-2 border-dashed rounded-lg border-muted">
        <div className="w-16 h-16 mb-4 rounded-full bg-secondary flex items-center justify-center">
          <Maximize2 className="w-8 h-8 opacity-50" />
        </div>
        <h3 className="text-lg font-medium mb-1">No images generated yet</h3>
        <p>Enter a prompt and upload examples to get started</p>
      </div>
    )
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {displayItems.map((item, index) => (
          <Card 
            key={index} 
            className="group relative overflow-hidden aspect-square bg-secondary cursor-pointer"
            onClick={() => !isLoading && typeof item === 'string' && setViewingImage(item)}
          >
            {isLoading ? (
              <div className="w-full h-full animate-pulse bg-muted-foreground/10" />
            ) : (
              <>
                <img 
                  src={item as string} 
                  alt={`Generated ${index + 1}`} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex justify-end gap-2" onClick={(e) => e.stopPropagation()}>
                  <Button size="icon" variant="secondary" className="h-8 w-8">
                    <Download className="w-4 h-4" />
                  </Button>
                  <Button size="icon" variant="secondary" className="h-8 w-8">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </>
            )}
          </Card>
        ))}
      </div>
      
      <ImageModal 
        isOpen={!!viewingImage}
        imageUrl={viewingImage}
        onClose={() => setViewingImage(null)}
      />
    </>
  )
}
