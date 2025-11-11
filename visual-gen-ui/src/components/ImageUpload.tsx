import React, { useCallback, useState } from 'react';
import type { ExampleImage } from '../types';
import './ImageUpload.css';

interface ImageUploadProps {
  images: ExampleImage[];
  onImagesChange: (images: ExampleImage[]) => void;
  maxImages?: number;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  images,
  onImagesChange,
  maxImages = 5,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleFiles = useCallback((files: FileList | null) => {
    if (!files) return;

    const newImages: ExampleImage[] = [];
    const remainingSlots = maxImages - images.length;

    for (let i = 0; i < Math.min(files.length, remainingSlots); i++) {
      const file = files[i];

      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert(`${file.name} is not an image file`);
        continue;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        alert(`${file.name} is too large. Max size is 10MB`);
        continue;
      }

      const preview = URL.createObjectURL(file);
      newImages.push({
        id: `${Date.now()}-${i}`,
        file,
        preview,
      });
    }

    if (newImages.length > 0) {
      onImagesChange([...images, ...newImages]);
    }
  }, [images, maxImages, onImagesChange]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  }, [handleFiles]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
  }, [handleFiles]);

  const removeImage = useCallback((id: string) => {
    const imageToRemove = images.find(img => img.id === id);
    if (imageToRemove) {
      URL.revokeObjectURL(imageToRemove.preview);
      onImagesChange(images.filter(img => img.id !== id));
    }
  }, [images, onImagesChange]);

  const canAddMore = images.length < maxImages;

  return (
    <div className="image-upload">
      <label className="image-upload-label">
        Example Images ({images.length}/{maxImages})
      </label>
      <p className="image-upload-description">
        Upload 1-{maxImages} images that demonstrate the style, composition, or characteristics you want
      </p>

      {images.length > 0 && (
        <div className="image-preview-grid">
          {images.map((image) => (
            <div key={image.id} className="image-preview-item">
              <img src={image.preview} alt={image.file.name} />
              <button
                type="button"
                className="image-remove-btn"
                onClick={() => removeImage(image.id)}
                aria-label="Remove image"
              >
                ×
              </button>
              <span className="image-filename">{image.file.name}</span>
            </div>
          ))}
        </div>
      )}

      {canAddMore && (
        <div
          className={`image-dropzone ${isDragging ? 'dragging' : ''}`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <input
            type="file"
            id="image-upload-input"
            className="image-upload-input"
            accept="image/*"
            multiple
            onChange={handleFileInput}
          />
          <label htmlFor="image-upload-input" className="image-dropzone-label">
            <svg className="upload-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            <span className="upload-text">
              <strong>Click to upload</strong> or drag and drop
            </span>
            <span className="upload-hint">
              PNG, JPG, GIF up to 10MB
            </span>
          </label>
        </div>
      )}

      {!canAddMore && (
        <p className="max-images-message">
          Maximum number of images reached. Remove an image to add more.
        </p>
      )}
    </div>
  );
};
