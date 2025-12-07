import React from 'react';
import { useGeneration } from '../../context/GenerationContext';
import { Button } from '../ui/Button';
import './ResultGallery.css';

export const ResultGallery: React.FC = () => {
  const { history, isGenerating } = useGeneration();

  if (history.length === 0 && !isGenerating) {
    return (
      <div className="gallery-empty">
        <div className="gallery-placeholder glass-panel">
            <span className="placeholder-icon">✨</span>
            <p>Your creations will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="gallery-container">
       {isGenerating && (
         <div className="generating-card glass-panel">
           <div className="pulse-loader"></div>
           <p>Dreaming up your image...</p>
         </div>
       )}
       
       {history.map((result) => (
         <div key={result.id} className="result-card glass-panel animate-fade-in">
           <div className="result-images">
             {result.images?.map((img, idx) => (
               <div key={idx} className="result-image-wrapper">
                 <img src={img.url} alt={`Generated content ${idx}`} />
                 <div className="image-overlay">
                   <Button size="sm" variant="secondary" onClick={() => window.open(img.url, '_blank')}>
                     Download
                   </Button>
                 </div>
               </div>
             ))}
           </div>
           <div className="result-details">
             <p className="result-prompt">"{result.prompt}"</p>
             <span className="result-date">
                 {new Date(result.createdAt).toLocaleTimeString()}
             </span>
           </div>
         </div>
       ))}
    </div>
  );
};
