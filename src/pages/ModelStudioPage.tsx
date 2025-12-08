import { useState } from 'react'
import { Sliders, ChevronRight, Check } from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Textarea } from '../components/ui/Textarea'
import { ImageUploader } from '../components/features/ImageUploader'
import { motion, AnimatePresence } from 'framer-motion'
import { PageLayout } from '../layouts/PageLayout'
import { cn } from '../lib/utils'
import { Dialog } from '../components/ui/Dialog'
import { useNavigate } from 'react-router-dom'
import { api } from '../services/api'

export function ModelStudioPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [modelName, setModelName] = useState('')
  const [modelDescription, setModelDescription] = useState('')
  const [images, setImages] = useState<File[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [showSuccessModal, setShowSuccessModal] = useState(false)
  const [analyzedTags, setAnalyzedTags] = useState<string[]>([])
  const navigate = useNavigate()
  
  // Mock Tuning Params
  const [tuning, setTuning] = useState({
    styleStrength: 0.8,
    colorFidelity: 0.9,
    compositionStrictness: 0.5
  })

  const handleNext = async () => {
    if (step === 1) {
      if (images.length === 0) return;
      
      setIsProcessing(true)
      try {
        // Prepare base64 images
        const imagePromises = images.map(file => {
            return new Promise<string>((resolve) => {
              const reader = new FileReader();
              reader.onloadend = () => resolve(reader.result as string);
              reader.readAsDataURL(file);
            });
        });
        const base64Images = await Promise.all(imagePromises);

        // Call backend analysis
        const analysis = await api.analyzeStyle(base64Images);
        
        setModelDescription(analysis.description);
        setAnalyzedTags(analysis.tags);
        
        setStep(2);
      } catch (error) {
        console.error("Analysis failed", error);
        // Error is handled by global toast, stay on step 1
      } finally {
        setIsProcessing(false)
      }
    } else if (step === 2) {
      setStep(3)
    }
  }

  const handleSave = async () => {
    setIsSaving(true)
    try {
      // Convert images to base64 for key-value storage in this demo
      const imagePromises = images.map(file => {
        return new Promise<string>((resolve) => {
          const reader = new FileReader();
          reader.onloadend = () => resolve(reader.result as string);
          reader.readAsDataURL(file);
        });
      });
      
      const base64Images = await Promise.all(imagePromises);
      
      await api.createStyleModel(modelName, modelDescription, base64Images);
      setShowSuccessModal(true);
    } catch (error) {
      console.error("Failed to save model", error)
      // Error handled by global toast
    } finally {
      setIsSaving(false)
    }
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
      setShowSuccessModal(false)
  }

  return (
    <PageLayout 
        title="Style Model" 
        description="Create and tune your personal Design System models."
    >
        {/* Content Area */}
        <div className="flex-1 flex gap-8 overflow-hidden">
            
            <AnimatePresence mode="wait">
                {step === 1 && (
                    <motion.div 
                        key="step1"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="w-full h-full flex flex-col"
                    >
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-full">
                            {/* Left: Instructions */}
                            <div className="space-y-6">
                                <div className="p-6 rounded-3xl glass-panel">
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
                                <div className="flex-1 rounded-3xl glass-panel p-6 flex flex-col">
                                    <ImageUploader 
                                        images={images} 
                                        onImagesChange={setImages} 
                                    />
                                </div>
                                <Button 
                                    size="lg" 
                                    className="w-full rounded-full h-14 text-lg glass-button-primary border-0"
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
                                <div className="p-6 rounded-3xl glass-panel space-y-6">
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
                                            {analyzedTags.length > 0 ? analyzedTags.map(tag => (
                                                <span key={tag} className="px-2 py-1 bg-white/50 rounded-md text-xs font-medium border border-white/20 text-slate-700">
                                                    #{tag}
                                                </span>
                                            )) : (
                                                <span className="text-xs text-muted-foreground italic">No tags detected</span>
                                            )}
                                        </div>
                                    </div>
                                </div>

                                <Button 
                                    size="lg" 
                                    className="w-full rounded-full h-14 text-lg glass-button-primary border-0"
                                    onClick={() => setStep(3)}
                                >
                                    Confirm Tuning
                                    <ChevronRight className="w-5 h-5 ml-2" />
                                </Button>
                            </div>

                            {/* Preview */}
                            <div className="lg:col-span-2 rounded-3xl glass-panel p-6 flex flex-col relative overflow-hidden">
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
                        <div className="max-w-md w-full p-8 rounded-3xl glass-panel space-y-6">
                             <div className="text-center">
                                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full mx-auto flex items-center justify-center mb-4">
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
                                    isLoading={isSaving}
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

        {/* Bottom Step Indicators */}
        <div className="mt-8 flex justify-center">
            <div className="flex items-center gap-2 bg-white/40 backdrop-blur-md p-3 rounded-full border border-white/20 shadow-sm">
                {[1, 2, 3].map((s) => (
                    <div key={s} className="flex items-center">
                        <div className={cn(
                            "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all",
                            step >= s 
                                ? "bg-white text-slate-900 shadow-md" 
                                : "bg-white/20 text-muted-foreground"
                        )}>
                            {step > s ? <Check className="w-4 h-4"/> : s}
                        </div>
                        {s < 3 && <div className={cn("w-12 h-0.5 mx-2 bg-black/5", step > s && "bg-black/20")} />}
                    </div>
                ))}
            </div>
        </div>

        {/* Success Modal */}
        <Dialog isOpen={showSuccessModal} onClose={() => setShowSuccessModal(false)}>
            <div className="flex flex-col items-center text-center p-6 bg-white/90 backdrop-blur-xl border-white/40 rounded-3xl">
                <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                    <Check className="w-8 h-8 text-emerald-600" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-2">Model Saved!</h2>
                <p className="text-muted-foreground mb-6">
                    "{modelName}" has been successfully added to your library. It is now available in the Asset Generator.
                </p>
                <div className="flex flex-col w-full gap-3">
                    <Button size="lg" className="w-full rounded-full" onClick={handleGoToWorkstation}>
                        Open Asset Generator
                    </Button>
                    <Button variant="outline" className="w-full rounded-full" onClick={handleCreateAnother}>
                        Create Another Model
                    </Button>
                </div>
            </div>
        </Dialog>
      </PageLayout>
  )
}
