import { useState, useEffect } from 'react'
import { Moon, Sun, Check, Wand2 } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Textarea } from '../components/ui/Textarea'
import { ResultGrid } from '../components/features/ResultGrid'
import { motion } from 'framer-motion'
import { cn } from '../lib/utils'
import { PageLayout } from '../layouts/PageLayout'
import { api, type StyleModel } from '../services/api'

// Helper to assign colors to models since backend doesn't store them yet
const MODEL_COLORS = [
  'bg-indigo-200 text-indigo-700',
  'bg-fuchsia-200 text-fuchsia-700',
  'bg-rose-200 text-rose-700',
  'bg-slate-200 text-slate-700',
  'bg-emerald-200 text-emerald-700',
  'bg-amber-200 text-amber-700',
]

export function GeneratePage() {
  const [prompt, setPrompt] = useState('')
  const [styleModels, setStyleModels] = useState<StyleModel[]>([])
  const [selectedModel, setSelectedModel] = useState<StyleModel | null>(null)
  
  const [config, setConfig] = useState({
    aspectRatio: '16:9',
    count: 2,
    themeMode: 'light' as 'light' | 'dark'
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [results, setResults] = useState<string[]>([])

  useEffect(() => {
    loadModels()
  }, [])

  const loadModels = async () => {
    try {
      const models = await api.getStyleModels()
      setStyleModels(models)
      if (models.length > 0) {
        setSelectedModel(models[0])
      }
    } catch (error) {
      console.error('Failed to load style models', error)
    }
  }

  const handleGenerate = async () => {
    if (!prompt) return

    setIsGenerating(true)
    setResults([])

    try {
      // Parallel requests for count
      const promises = Array(config.count).fill(0).map(() => 
        api.generateImage(prompt, selectedModel?.id)
      )
      
      const generations = await Promise.all(promises)
      setResults(generations.map(g => g.imageUrl))
    } catch (error) {
      console.error('Failed to generate image', error)
      // Error is handled by global interceptor in api.ts
    } finally {
      setIsGenerating(false)
    }
  }

  return (
    <PageLayout 
      title="Asset Generator" 
      description="Generate high-fidelity UI assets with AI models."
      contentClassName="flex flex-col lg:flex-row gap-8 h-full overflow-hidden"
    >
      {/* Left Panel - Control Center */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full lg:w-[480px] flex flex-col gap-8 shrink-0 h-full overflow-y-auto pb-20 lg:pb-0"
      >
        {/* Glass Card Container for Controls */}
        <div className="rounded-3xl glass-panel p-5 space-y-6 min-h-full">
            
            {/* Style Model Selection */}
            <div className="space-y-3">
               <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70 ml-1">
                 Active Style Model
               </label>
               {styleModels.length === 0 ? (
                 <div className="text-sm text-muted-foreground p-4 text-center border rounded-xl border-dashed">
                   No style models found. Create one in the Studio!
                 </div>
               ) : (
               <div className="grid grid-cols-2 gap-3">
                  {styleModels.map((model, index) => (
                    <button
                      key={model.id}
                      onClick={() => setSelectedModel(model)}
                      className={cn(
                        "rounded-xl p-3 text-left border transition-all relative overflow-hidden group",
                        selectedModel?.id === model.id 
                          ? "bg-primary/5 border-primary shadow-sm" 
                          : "bg-white/50 border-transparent hover:bg-white/80"
                      )}
                    >
                      <div className="flex items-center gap-3 relative z-10">
                        <div className={cn("w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold", MODEL_COLORS[index % MODEL_COLORS.length])}>
                          {model.name[0]}
                        </div>
                        <span className="text-sm font-medium leading-tight truncate">{model.name}</span>
                      </div>
                      {selectedModel?.id === model.id && (
                        <div className="absolute top-2 right-2 text-primary">
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                    </button>
                  ))}
               </div>
               )}
               {selectedModel && (
                 <p className="text-[11px] text-muted-foreground pl-1 leading-snug">
                   {selectedModel.description}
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
            
            <div className="space-y-3">
               <div className="grid grid-cols-2 gap-4">
                  {/* Aspect Ratio */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground ml-1">Ratio</label>
                    <div className="flex bg-white/50 p-1 rounded-xl border border-white/40">
                       {['16:9', '9:16', '1:1'].map((ratio) => (
                         <button
                           key={ratio}
                           onClick={() => setConfig({ ...config, aspectRatio: ratio })}
                           className={cn(
                             "flex-1 py-1.5 text-xs font-medium rounded-lg transition-all",
                             config.aspectRatio === ratio
                               ? "bg-white shadow-sm text-slate-800"
                               : "text-muted-foreground hover:text-slate-700 hover:bg-white/50"
                           )}
                         >
                           {ratio}
                         </button>
                       ))}
                    </div>
                  </div>

                  {/* Theme Mode */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wide text-muted-foreground ml-1">Theme</label>
                    <div className="flex bg-white/50 p-1 rounded-xl border border-white/40">
                       <button
                           onClick={() => setConfig({ ...config, themeMode: 'light' })}
                           className={cn(
                             "flex-1 py-1.5 flex items-center justify-center gap-1.5 text-xs font-medium rounded-lg transition-all",
                             config.themeMode === 'light'
                               ? "bg-white shadow-sm text-slate-800"
                               : "text-muted-foreground hover:text-slate-700 hover:bg-white/50"
                           )}
                         >
                           <Sun className="w-3.5 h-3.5" />
                           <span className="hidden sm:inline">Light</span>
                         </button>
                         <button
                           onClick={() => setConfig({ ...config, themeMode: 'dark' })}
                           className={cn(
                             "flex-1 py-1.5 flex items-center justify-center gap-1.5 text-xs font-medium rounded-lg transition-all",
                             config.themeMode === 'dark'
                               ? "bg-slate-800 shadow-sm text-white"
                               : "text-muted-foreground hover:text-slate-700 hover:bg-white/50"
                           )}
                         >
                           <Moon className="w-3.5 h-3.5" />
                            <span className="hidden sm:inline">Dark</span>
                         </button>
                    </div>
                  </div>
               </div>
            </div>
            
             <Button 
                size="lg" 
                className="w-full text-base font-semibold rounded-full h-12 glass-button-primary border-0"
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
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex-1 rounded-3xl glass-panel p-6 lg:p-10 flex flex-col gap-6 relative overflow-hidden min-h-0"
      >
        {/* Background Mesh (Local to canvas for depth) */}
        <div className="absolute inset-0 bg-mesh opacity-20 -z-10" />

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
    </PageLayout>
  )
}
