import { Card } from '../components/ui/Card'
import { Download } from 'lucide-react'
import { Button } from '../components/ui/Button'

export function GalleryPage() {
  // Mock data
  const galleryItems = Array(12).fill(0).map((_, i) => ({
    id: i,
    url: `https://picsum.photos/seed/${i + 100}/500/500`,
    prompt: "A beautiful landscape with mountains"
  }))

  return (
    <div className="p-8 max-w-[1600px] mx-auto">
      <h1 className="text-3xl font-bold mb-8">LinkedIn Library</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {galleryItems.map((item) => (
          <Card key={item.id} className="group relative aspect-square overflow-hidden">
            <img 
              src={item.url} 
              alt={item.prompt} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
              <p className="text-white text-sm line-clamp-2 mb-4">{item.prompt}</p>
              <Button size="sm" variant="secondary" className="w-full gap-2">
                 <Download className="w-4 h-4" /> Download
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
