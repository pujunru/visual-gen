import { useState } from 'react'
import { Sliders, ChevronRight, Check } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Textarea } from '../components/ui/Textarea'
import { ImageUploader } from '../components/features/ImageUploader'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '../lib/utils'
import { Dialog } from '../components/ui/Dialog'
import { useNavigate } from 'react-router-dom'

export function ModelStudioPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [modelName, setModelName] = useState('')
  const [modelDescription, setModelDescription] = useState('')
  const [images, setImages] = useState<File[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const navigate = useNavigate()
  
  // Mock Tuning Params
  const [tuning, setTuning] = useState({
    styleStrength: 0.8,
    colorFidelity: 0.9,
    compositionStrictness: 0.5
  })

  const handleNext = () => {
    if (step === 1) {
      setIsProcessing(true)
      // Simulate inference
      setTimeout(() => {
        setIsProcessing(false)
        setStep(2)
      }, 1500)
    } else if (step === 2) {
      setStep(3)
    }
  }

  const handleSave = () => {
    // Simulate save duration
    setTimeout(() => {
        setShowSuccessModal(true)
    }, 500)
  }

  const handleGoToWorkstation = () => {
      setShowSuccessModal(false)
      navigate('/generate')
  }

  const handleCreateAnother = () => {
      setShowSuccessModal(false)
      // Reset state
      setStep(1)
      setModelName('')
      setModelDescription('')
      setImages([])
      setTuning({
          styleStrength: 0.8,
          colorFidelity: 0.9,
          compositionStrictness: 0.5
      })
  }

  return (
    <div className="max-w-[1200px] mx-auto h-full flex flex-col p-6 overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
            <div>
               <h1 className="text-3xl font-bold tracking-tight">Model Studio</h1>
               <p className="text-muted-foreground mt-1">Create and tune your personal Design System models.</p>
            </div>
            
            {/* Step Indicators */}
            <div className="flex items-center gap-2">
                {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center">
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                            step >= s 
                                ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" 
                                : "bg-muted text-muted-foreground"
                        )}>
                            {step > s ? <Check className="w-4 h-4"/> : s}
                        </div>
                        {s < 3 && <div className={cn("w-12 h-0.5 mx-2 bg-muted", step > s && "bg-primary")} />}
                    </div>
                ))}
            </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex gap-8 overflow-hidden">
            
            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div 
                        key="step1"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="w-full h-full flex flex-col"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                            {/* Left: Instructions */}
                            <div className="space-y-6">
                                <div className="p-6 rounded-3xl bg-white/60 border border-white/20 backdrop-blur-lg shadow-soft">
                                    <h3 className="text-xl font-semibold mb-4">1. Define your Style</h3>
                                    <p className="text-muted-foreground mb-4">
                                        Upload 5-10 images that represent the visual style you want to capture. 
                                        This references will be used to train your custom model.
                                    </p>
                                    <div className="bg-primary/5 rounded-2xl p-4 border border-primary/10">
                                        <div className="flex items-start gap-3">
                                            <div className="p-2 bg-primary/10 rounded-full text-primary shrink-0">
                                                <Sliders className="w-4 h-4" /> 
                                            </div>
                                            <div>
                                                <h4 className="text-sm font-bold text-primary mb-1">Tip</h4>
                                                <p className="text-xs text-primary/80 leading-relaxed">
                                                    For best results, ensure your images have a consistent theme, lighting, and color palette. 
                                                    The system will infer these commonalities in the next step.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Right: Upload */}
                            <div className="h-full flex flex-col gap-4">
                                <div className="flex-1 rounded-3xl bg-white/40 border border-white/20 backdrop-blur-lg shadow-soft p-6 flex flex-col">
                                    <ImageUploader 
                                        images={images} 
                                        onImagesChange={setImages} 
                                    />
                                </div>
                                <Button 
                                    size="lg" 
                                    className="w-full rounded-full h-14 text-lg"
                                    onClick={handleNext}
                                    disabled={images.length === 0}
                                    isLoading={isProcessing}
                                >
                                    {isProcessing ? "Analyzing Style..." : "Start Inference"}
                                    {!isProcessing && <ChevronRight className="w-5 h-5 ml-2" />}
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}

                {step === 2 && (
                    <motion.div 
                        key="step2"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="w-full h-full flex flex-col"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 h-full">
                            {/* Controls */}
                            <div className="lg:col-span-1 space-y-6">
                                <div className="p-6 rounded-3xl bg-white/60 border border-white/20 backdrop-blur-lg shadow-soft space-y-6">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Sliders className="w-5 h-5 text-primary" />
                                        <h3 className="text-xl font-semibold">Tuning</h3>
                                    </div>
                                    
                                    <div className="space-y-4">
                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="font-medium">Style Strength</span>
                                                <span className="text-muted-foreground">{Math.round(tuning.styleStrength * 100)}%</span>
                                            </div>
                                            <input 
                                                type="range" 
                                                min="0" max="1" step="0.1"
                                                value={tuning.styleStrength}
                                                onChange={(e) => setTuning({...tuning, styleStrength: parseFloat(e.target.value)})}
                                                className="w-full accent-primary"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="font-medium">Color Fidelity</span>
                                                <span className="text-muted-foreground">{Math.round(tuning.colorFidelity * 100)}%</span>
                                            </div>
                                            <input 
                                                type="range" 
                                                min="0" max="1" step="0.1"
                                                value={tuning.colorFidelity}
                                                onChange={(e) => setTuning({...tuning, colorFidelity: parseFloat(e.target.value)})}
                                                className="w-full accent-primary"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex justify-between text-sm">
                                                <span className="font-medium">Composition Strictness</span>
                                                <span className="text-muted-foreground">{Math.round(tuning.compositionStrictness * 100)}%</span>
                                            </div>
                                            <input 
                                                type="range" 
                                                min="0" max="1" step="0.1"
                                                value={tuning.compositionStrictness}
                                                onChange={(e) => setTuning({...tuning, compositionStrictness: parseFloat(e.target.value)})}
                                                className="w-full accent-primary"
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-4 border-t border-white/20">
                                        <h4 className="text-sm font-bold uppercase text-muted-foreground mb-2">Detected Tags</h4>
                                        <div className="flex flex-wrap gap-2">
                                            {["vector", "flat-design", "blue-palette", "minimal"].map(tag => (
                                                <span key={tag} className="px-2 py-1 bg-white/50 rounded-md text-xs font-medium border border-white/20">
                                                    #{tag}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <Button 
                                    size="lg" 
                                    className="w-full rounded-full h-14 text-lg"
                                    onClick={() => setStep(3)}
                                >
                                    Confirm Tuning
                                    <ChevronRight className="w-5 h-5 ml-2" />
                                </Button>
                            </div>

                            {/* Preview */}
                            <div className="lg:col-span-2 rounded-3xl bg-white/40 border border-white/20 backdrop-blur-lg shadow-soft p-6 flex flex-col relative overflow-hidden">
                                <div className="absolute inset-0 bg-mesh opacity-30 -z-10" />
                                <h3 className="font-bold text-muted-foreground uppercase tracking-wide mb-4">Inference Preview</h3>
                                
                                <div className="grid grid-cols-2 gap-4 auto-rows-fr h-full">
                                   {/* Fake Preview Results */}
                                   <div className="bg-white/50 rounded-2xl overflow-hidden border border-white/20 flex items-center justify-center">
                                        <span className="text-muted-foreground/50 text-sm">Preview 1 (Tuned)</span>
                                   </div>
                                   <div className="bg-white/50 rounded-2xl overflow-hidden border border-white/20 flex items-center justify-center">
                                        <span className="text-muted-foreground/50 text-sm">Preview 2 (Tuned)</span>
                                   </div>
                                    <div className="bg-white/50 rounded-2xl overflow-hidden border border-white/20 flex items-center justify-center">
                                        <span className="text-muted-foreground/50 text-sm">Preview 3 (Tuned)</span>
                                   </div>
                                   <div className="bg-white/50 rounded-2xl overflow-hidden border border-white/20 flex items-center justify-center">
                                        <span className="text-muted-foreground/50 text-sm">Preview 4 (Tuned)</span>
                                   </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
                
                {step === 3 && (
                     <motion.div 
                        key="step3"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full h-full flex flex-col items-center justify-center"
                    >
                        <div className="max-w-md w-full p-8 rounded-3xl bg-white/80 border border-white/20 backdrop-blur-xl shadow-2xl space-y-6">
                             <div className="text-center">
                                <div className="w-16 h-16 bg-primary/10 text-primary rounded-full mx-auto flex items-center justify-center mb-4">
                                    <Check className="w-8 h-8" />
                                 </div>
                                <h2 className="text-2xl font-bold">Finalize Model</h2>
                                <p className="text-muted-foreground mt-2 text-sm">
                                    Your style has been verified. Give it a name to save it to your library.
                                </p>
                             </div>
                             
                             <div className="space-y-4">
                                <div className="space-y-3">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70 ml-1">
                                        Model Name
                                    </label>
                                    <Textarea 
                                        placeholder="e.g., 'Corporate Tech Blue'"
                                        className="min-h-[50px] resize-none text-lg font-medium"
                                        value={modelName}
                                        onChange={(e) => setModelName(e.target.value)}
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground/70 ml-1">
                                        Description / Usage Notes
                                    </label>
                                    <Textarea 
                                        placeholder="Where should this style be used?"
                                        className="min-h-[80px] text-base resize-none"
                                        value={modelDescription}
                                        onChange={(e) => setModelDescription(e.target.value)}
                                    />
                                </div>

                                 <Button 
                                    size="lg" 
                                    className="w-full rounded-full h-12 shadow-lg shadow-primary/20" 
                                    onClick={handleSave}
                                    disabled={!modelName}
                                >
                                    Save to Library
                                 </Button>
                                 <Button variant="ghost" className="w-full" onClick={() => setStep(2)}>
                                    Back to Tuning
                                 </Button>
                             </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>

        {/* Success Modal */}
        <Dialog isOpen={showSuccessModal} onClose={() => setShowSuccessModal(false)}>
            <div className="p-8 flex flex-col items-center text-center space-y-6">
                <div className="w-20 h-20 bg-green-500/10 text-green-600 rounded-full flex items-center justify-center">
                   <Check className="w-10 h-10" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">Model Saved Successfully!</h2>
                  <p className="text-muted-foreground mt-2 text-balance">
                      "{modelName}" has been added to your design library and is ready for use.
                  </p>
                </div>
                
                <div className="flex flex-col gap-3 w-full max-w-xs">
                    <Button size="lg" className="w-full rounded-full" onClick={handleGoToWorkstation}>
                        Open Workstation
                    </Button>
                    <Button variant="ghost" className="w-full" onClick={handleCreateAnother}>
                        Create Another Model
                    </Button>
                </div>
            </div>
        </Dialog>
    </div>
  )
}
