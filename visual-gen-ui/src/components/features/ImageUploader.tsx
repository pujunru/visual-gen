import React, { useRef, useState } from 'react';
import { useGeneration } from '../../context/GenerationContext';

import './ImageUploader.css';

export const ImageUploader: React.FC = () => {
  const { exampleImages, addExampleImages, removeExampleImage } = useGeneration();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      addExampleImages(Array.from(e.target.files));
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files) {
      const allowedFiles = Array.from(e.dataTransfer.files).filter(file => 
        file.type.startsWith('image/')
      );
      addExampleImages(allowedFiles);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="uploader-container">
      <div className="upload-header">
        <h3>Reference Images</h3>
        <span className="upload-hint">{exampleImages.length}/5 images</span>
      </div>

      <div 
        className={`drop-zone ${isDragging ? 'dragging' : ''} ${exampleImages.length === 0 ? 'empty' : ''}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={() => fileInputRef.current?.click()}
      >
        <input 
          type="file" 
          ref={fileInputRef} 
          hidden 
          multiple 
          accept="image/*"
          onChange={handleFileChange} 
        />
        
        {exampleImages.length === 0 ? (
          <div className="empty-state">
            <span className="upload-icon">🖼️</span>
            <p>Drag & drop images here, or click to browse</p>
            <p className="sub-text">Supports JPG, PNG, WebP</p>
          </div>
        ) : (
           <div className="image-grid">
             {exampleImages.map((file, index) => (
               <div key={index} className="preview-card" onClick={(e) => e.stopPropagation()}>
                 <img src={URL.createObjectURL(file)} alt={`preview ${index}`} />
                 <button 
                  className="remove-btn" 
                  onClick={() => removeExampleImage(index)}
                  title="Remove image"
                 > 
                   × 
                 </button>
               </div>
             ))}
             {exampleImages.length < 5 && (
               <div className="add-more" onClick={() => fileInputRef.current?.click()}>
                 <span>+</span>
               </div>
             )}
           </div>
        )}
      </div>
    </div>
  );
};
