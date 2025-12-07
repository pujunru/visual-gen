import React from 'react';
import { useGeneration } from '../context/GenerationContext';
import { ImageUploader } from '../components/features/ImageUploader';
import { ResultGallery } from '../components/features/ResultGallery';
import { Button } from '../components/ui/Button';
import './GeneratePage.css';

export const GeneratePage: React.FC = () => {
  const { prompt, setPrompt, generateImages, isGenerating, error } = useGeneration();

  return (
    <div className="generate-page">
      <div className="workspace-grid">
        {/* Left Panel: Inputs */}
        <div className="input-panel">
           <div className="panel-header">
             <h1 className="page-title text-gradient">Create</h1>
             <p className="page-subtitle">Transform your ideas into reality</p>
           </div>
           
           <div className="glass-panel input-container">
             <ImageUploader />
             
             <div className="prompt-section">
               <label className="section-label">Prompt</label>
               <textarea 
                className="prompt-input" 
                placeholder="Describe what you want to see... (e.g. 'A futuristic city with neon lights')"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={4}
               />
             </div>

             {error && <div className="error-message">{error}</div>}

             <div className="action-section">
               <Button 
                size="lg" 
                className="generate-btn" 
                onClick={generateImages}
                isLoading={isGenerating}
                rightIcon={!isGenerating ? "✨" : undefined}
               >
                 {isGenerating ? 'Generating...' : 'Generate Images'}
               </Button>
             </div>
           </div>
        </div>

        {/* Right Panel: Results */}
        <div className="results-panel">
          <div className="panel-header">
             <h2>Results</h2>
          </div>
          <ResultGallery />
        </div>
      </div>
    </div>
  );
};
