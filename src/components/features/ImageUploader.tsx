import { useState, useCallback, type ChangeEvent, type DragEvent } from 'react'
import { Upload, X } from 'lucide-react'
import { cn } from '../../lib/utils'
import { Card } from '../ui/Card'

interface ImageUploaderProps {
  images: File[]
  onImagesChange: (images: File[]) => void
  maxImages?: number
}

export function ImageUploader({ images, onImagesChange, maxImages = 5 }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false)

  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }, [])

  const handleDragLeave = useCallback((e: DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
  }, [])

  const handleDrop = useCallback((e: DragEvent) => {
    e.preventDefault()
    setIsDragging(false)
    
    if (images.length >= maxImages) return

    const files = Array.from(e.dataTransfer.files).filter(file => 
      file.type.startsWith('image/')
    )
    
    const remainingSlots = maxImages - images.length
    const newFiles = files.slice(0, remainingSlots)
    
    if (newFiles.length > 0) {
      onImagesChange([...images, ...newFiles])
    }
  }, [images, maxImages, onImagesChange])

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && images.length < maxImages) {
      const files = Array.from(e.target.files).filter(file => 
        file.type.startsWith('image/')
      )
      const remainingSlots = maxImages - images.length
      const newFiles = files.slice(0, remainingSlots)
      
      if (newFiles.length > 0) {
        onImagesChange([...images, ...newFiles])
      }
    }
    // Reset input
    e.target.value = ''
  }

  const removeImage = (index: number) => {
    const newImages = [...images]
    newImages.splice(index, 1)
    onImagesChange(newImages)
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          Example Images ({images.length}/{maxImages})
        </label>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {images.map((file, index) => (
          <Card key={index} className="relative aspect-square overflow-hidden group">
            <img 
              src={URL.createObjectURL(file)} 
              alt={`preview ${index}`} 
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => removeImage(index)}
              className="absolute top-1 right-1 p-1 bg-black/50 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
            >
              <X className="w-4 h-4" />
            </button>
          </Card>
        ))}

        {images.length < maxImages && (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={cn(
              "aspect-square rounded-lg border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors bg-muted/30 hover:bg-muted/50",
              isDragging ? "border-primary bg-primary/10" : "border-muted-foreground/25"
            )}
          >
            <label className="cursor-pointer w-full h-full flex flex-col items-center justify-center p-4">
              <input 
                type="file" 
                accept="image/*" 
                multiple 
                className="hidden" 
                onChange={handleFileSelect}
              />
              <Upload className="w-8 h-8 text-muted-foreground mb-2" />
              <span className="text-xs text-center text-muted-foreground">
                <span className="font-semibold text-primary">Click to upload</span> or drag and drop
              </span>
            </label>
          </div>
        )}
      </div>
    </div>
  )
}
