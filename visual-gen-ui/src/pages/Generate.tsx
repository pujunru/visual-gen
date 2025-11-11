import React, { useState, useCallback } from 'react';
import { ImageUpload } from '../components/ImageUpload';
import { PromptInput } from '../components/PromptInput';
import { GenerationResults } from '../components/GenerationResults';
import type { ExampleImage, GenerationResult } from '../types';
import { api } from '../services/api';
import './Generate.css';

export const Generate: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [exampleImages, setExampleImages] = useState<ExampleImage[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GenerationResult | null>(null);
  const [outputCount, setOutputCount] = useState(2);
  const [aspectRatio, setAspectRatio] = useState('16:9');

  const canGenerate = prompt.trim().length > 0 && !isGenerating;

  const handleGenerate = useCallback(async () => {
    if (!canGenerate) return;

    setIsGenerating(true);
    setResult(null);

    try {
      const generationResult = await api.generateImage({
        prompt: prompt.trim(),
        exampleImages: exampleImages.map(img => img.file),
        outputCount,
        aspectRatio,
      });

      setResult(generationResult);
    } catch (error) {
      setResult({
        id: 'error',
        status: 'failed',
        error: error instanceof Error ? error.message : 'An unexpected error occurred',
        createdAt: new Date(),
      });
    } finally {
      setIsGenerating(false);
    }
  }, [prompt, exampleImages, outputCount, aspectRatio, canGenerate]);

  const handleRegenerate = useCallback(() => {
    handleGenerate();
  }, [handleGenerate]);

  const handleClear = useCallback(() => {
    setPrompt('');
    setExampleImages([]);
    setResult(null);
  }, []);

  return (
    <div className="generate-page">
      <header className="generate-header">
        <h1>AI Image Generation</h1>
        <p className="header-subtitle">
          Create stunning images by combining your prompt with example images
        </p>
      </header>

      <div className="generate-container">
        <div className="generate-form">
          <PromptInput
            value={prompt}
            onChange={setPrompt}
          />

          <ImageUpload
            images={exampleImages}
            onImagesChange={setExampleImages}
          />

          <div className="generation-options">
            <div className="option-group">
              <label htmlFor="output-count" className="option-label">
                Number of Images
              </label>
              <select
                id="output-count"
                value={outputCount}
                onChange={(e) => setOutputCount(Number(e.target.value))}
                className="option-select"
              >
                <option value={1}>1 Image</option>
                <option value={2}>2 Images</option>
                <option value={3}>3 Images</option>
                <option value={4}>4 Images</option>
              </select>
            </div>

            <div className="option-group">
              <label htmlFor="aspect-ratio" className="option-label">
                Aspect Ratio
              </label>
              <select
                id="aspect-ratio"
                value={aspectRatio}
                onChange={(e) => setAspectRatio(e.target.value)}
                className="option-select"
              >
                <option value="1:1">Square (1:1)</option>
                <option value="16:9">Landscape (16:9)</option>
                <option value="9:16">Portrait (9:16)</option>
                <option value="4:3">Standard (4:3)</option>
              </select>
            </div>
          </div>

          <div className="generate-actions">
            <button
              onClick={handleGenerate}
              disabled={!canGenerate}
              className="btn btn-primary"
            >
              {isGenerating ? 'Generating...' : 'Generate Images'}
            </button>

            {(prompt || exampleImages.length > 0) && !isGenerating && (
              <button
                onClick={handleClear}
                className="btn btn-secondary"
              >
                Clear All
              </button>
            )}
          </div>

          {!canGenerate && !isGenerating && (
            <div className="validation-message">
              <p>Please enter a prompt to generate images</p>
              {exampleImages.length > 0 && (
                <p className="hint">💡 Example images will be analyzed to guide the style</p>
              )}
            </div>
          )}
        </div>

        <GenerationResults
          result={result}
          isLoading={isGenerating}
          onRegenerate={handleRegenerate}
        />
      </div>
    </div>
  );
};
