import { Card } from '../components/ui/Card'
import { CloudUpload, Check } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { useState, useEffect } from 'react'
import { cn } from '../lib/utils'
import { PageLayout } from '../layouts/PageLayout'
import { api, type Generation } from '../services/api'
import { ImageModal } from '../components/ui/ImageModal'

export function GalleryPage() {
  const [selectedItems, setSelectedItems] = useState<string[]>([])
  const [galleryItems, setGalleryItems] = useState<Generation[]>([])
  const [viewingImage, setViewingImage] = useState<string | null>(null)

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const history = await api.getHistory()
        setGalleryItems(history)
      } catch (error) {
        console.error('Failed to load history', error)
      }
    }
    loadHistory()
  }, [])


  const toggleSelection = (id: string) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter(i => i !== id))
    } else {
      setSelectedItems([...selectedItems, id])
    }
  }

  const handleUpload = () => {
    alert(`Uploading ${selectedItems.length} assets to Drive...`)
    setSelectedItems([])
  }

  const actions = (
      <div className="flex gap-3">
             <Button variant="ghost" onClick={() => setSelectedItems(galleryItems.map(i => i.id))}>
                Select All
             </Button>
             <Button onClick={handleUpload} disabled={selectedItems.length === 0} className="rounded-full shadow-lg shadow-primary/20">
                <CloudUpload className="w-4 h-4 mr-2" />
                Upload to Drive ({selectedItems.length})
             </Button>
      </div>
  )

  return (
    <PageLayout 
        title="Drive Export" 
        description="Review and upload generated assets to the engineering shared drive."
        rightAction={actions}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {galleryItems.map((item) => {
          const isSelected = selectedItems.includes(item.id)
          return (
          <Card 
            key={item.id} 
            className={cn(
                "group relative aspect-square overflow-hidden glass-panel border-0 p-0 bg-white/20 transition-all cursor-pointer",
                isSelected ? "ring-4 ring-primary ring-offset-2" : "hover:scale-[1.02]"
            )}
            onClick={() => setViewingImage(item.imageUrl)}
          >
            <div className="w-full h-full bg-slate-100/50 animate-pulse absolute inset-0 -z-10" />
            <img 
              src={item.imageUrl} 
              alt={item.prompt} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              loading="lazy"
            />
            <div className={cn(
                "absolute inset-0 bg-slate-900/60 transition-opacity p-4 flex flex-col justify-end backdrop-blur-[2px]",
                isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
            )}>
              <div className="absolute top-3 right-3">
                 <button 
                    onClick={(e) => {
                        e.stopPropagation()
                        toggleSelection(item.id)
                    }}
                    className={cn(
                        "w-6 h-6 rounded-full border-2 border-white flex items-center justify-center transition-colors hover:scale-110",
                        isSelected ? "bg-primary border-primary" : "bg-transparent hover:bg-white/20"
                    )}
                 >
                    {isSelected && <Check className="w-4 h-4 text-white" />}
                 </button>
              </div>
              <p className="text-white text-xs font-medium line-clamp-2 mb-3">{item.prompt}</p>
              <Button 
                size="sm" 
                className="w-full gap-2 bg-white text-black hover:bg-white/90 border-0"
                onClick={(e) => {
                    e.stopPropagation()
                    toggleSelection(item.id)
                }}
              >
                 <CloudUpload className="w-4 h-4" /> {isSelected ? "Selected" : "Select for Upload"}
              </Button>
            </div>
          </Card>
        )})}
      </div>
      <ImageModal 
        isOpen={!!viewingImage} 
        imageUrl={viewingImage} 
        onClose={() => setViewingImage(null)}
      />
    </PageLayout>
  )
}
