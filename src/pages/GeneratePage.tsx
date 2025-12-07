import { useState } from 'react'
import { Wand2, Check } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Textarea } from '../components/ui/Textarea'
import { GenerationConfigPanel, type GenerationConfig } from '../components/features/GenerationConfig'
import { ResultGrid } from '../components/features/ResultGrid'
import { motion } from 'framer-motion'
import { cn } from '../lib/utils'

const MOCK_MODELS = [
  { id: 'm1', name: 'Corporate Memphis', color: 'bg-blue-500', description: 'Flat vector art with bold colors, ideal for tech SaaS marketing.' },
  { id: 'm2', name: 'Neon Cyberpunk', color: 'bg-purple-500', description: 'High contrast, futuristic cityscapes with glowing neon lights.' },
  { id: 'm3', name: 'Watercolor Dreams', color: 'bg-pink-500', description: 'Soft, bleeding edge watercolor style for organic and gentle visuals.' },
  { id: 'm4', name: 'Minimal Line Art', color: 'bg-zinc-800', description: 'Clean black and white lines, perfect for icons and simple diagrams.' },
]

export function GeneratePage() {
  const [prompt, setPrompt] = useState('')
  const [selectedModel, setSelectedModel] = useState<string | null>(null)
  const [config, setConfig] = useState<GenerationConfig>({
    aspectRatio: '1:1',
    count: 2
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<string[]>([])

  const handleGenerate = async () => {
    if (!prompt) return

    setIsGenerating(true)
    setResults([])

    // Mock API call
    setTimeout(() => {
      const newResults = Array(config.count).fill(0).map((_, i) => 
        `https://picsum.photos/seed/${Date.now() + i}/1024/1024`
      )
      setResults(newResults)
      setIsGenerating(false)
    }, 2500)
  }

  return (
    <div className="max-w-[1800px] mx-auto h-full flex flex-col lg:flex-row gap-6 p-4 lg:p-6 overflow-hidden">
      {/* Left Panel - Control Center */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="w-full lg:w-[480px] flex flex-col gap-4 shrink-0 h-full overflow-y-auto pb-20 lg:pb-0"
      >
          <div className="flex items-center gap-2 mb-2">
             <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Wand2 className="w-4 h-4" />
             </div>
             <h1 className="text-xl font-bold tracking-tight">Workstation</h1>
          </div>

        {/* Glass Card Container for Controls */}
        <div className="rounded-3xl border border-white/20 bg-white/60 backdrop-blur-xl shadow-soft p-5 space-y-6">
            
            {/* Style Model Selection */}
            <div className="space-y-3">
               <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70 ml-1">
                 Active Style Model
               </label>
               <div className="grid grid-cols-2 gap-3">
                  {MOCK_MODELS.map(model => (
                    <button
                      key={model.id}
                      onClick={() => setSelectedModel(model.id)}
                      className={cn(
                        "rounded-xl p-3 text-left border transition-all relative overflow-hidden group",
                        selectedModel === model.id 
                          ? "bg-primary/5 border-primary shadow-sm" 
                          : "bg-white/50 border-transparent hover:bg-white/80"
                      )}
                    >
                      <div className="flex items-center gap-3 relative z-10">
                        <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold", model.color)}>
                          {model.name[0]}
                        </div>
                        <span className="text-sm font-medium leading-tight">{model.name}</span>
                      </div>
                      {selectedModel === model.id && (
                        <div className="absolute top-2 right-2 text-primary">
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                    </button>
                  ))}
               </div>
               {!selectedModel && (
                 <p className="text-[10px] text-amber-600/80 font-medium pl-1">
                   * Please select a style model to ensure consistency.
                 </p>
               )}
               {selectedModel && (
                 <p className="text-[11px] text-muted-foreground pl-1 leading-snug">
                   {MOCK_MODELS.find(m => m.id === selectedModel)?.description}
                 </p>
               )}
            </div>
            
            <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
            
            {/* Prompt Section */}
            <div className="space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70 ml-1">
                Prompt
              </label>
              <div className="relative group">
                <Textarea
                  placeholder="Describe what you want to generate..."
                  className="min-h-[120px] text-base bg-white/50 border-transparent hover:bg-white/80 focus:bg-white transition-all resize-none p-4 rounded-2xl shadow-sm"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  maxLength={500}
                />
                <div className="absolute bottom-3 right-3 text-[10px] font-medium text-muted-foreground bg-white/50 px-2 py-1 rounded-full backdrop-blur-sm">
                   {prompt.length}/500
                </div>
              </div>
            </div>

            <div className="h-px w-full bg-gradient-to-r from-transparent via-border to-transparent" />
            
            {/* Configuration */}
            <div className="space-y-3">
               <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70 ml-1">
                 Output Settings
               </label>
               <GenerationConfigPanel 
                  config={config} 
                  onConfigChange={setConfig} 
                />
            </div>
            
             <Button 
                size="lg" 
                className="w-full text-base font-semibold shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all rounded-full h-12 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0"
                onClick={handleGenerate}
                isLoading={isGenerating}
                disabled={!prompt}
              >
                <Wand2 className="w-5 h-5 mr-2" />
                Generate Assets
              </Button>
        </div>
      </motion.div>

      {/* Right Panel - Canvas/Results */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="flex-1 rounded-3xl bg-white/40 border border-white/20 backdrop-blur-lg shadow-soft p-6 lg:p-10 flex flex-col gap-6 relative overflow-hidden"
      >
        {/* Background Mesh (Local to canvas for depth) */}
        <div className="absolute inset-0 bg-mesh opacity-50 -z-10" />

        <div className="flex items-center justify-between z-10">
          <div className="flex items-center gap-3 bg-white/50 px-3 py-1.5 rounded-full border border-white/20 backdrop-blur-sm">
             <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
             <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Live Canvas</span>
          </div>
          {results.length > 0 && (
             <Button variant="ghost" size="sm" className="text-muted-foreground hover:bg-white/50 rounded-full">
                Clear Canvas
             </Button>
          )}
        </div>
        
        <div className="flex-1 overflow-y-auto z-10 pr-2">
            <ResultGrid 
              results={results} 
              isLoading={isGenerating} 
              count={config.count}
            />
        </div>
      </motion.div>
    </div>
  )
}
