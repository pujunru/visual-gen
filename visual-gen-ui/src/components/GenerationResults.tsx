import React from 'react';
import type { GenerationResult } from '../types';
import './GenerationResults.css';

interface GenerationResultsProps {
  result: GenerationResult | null;
  isLoading: boolean;
  onRegenerate?: () => void;
}

export const GenerationResults: React.FC<GenerationResultsProps> = ({
  result,
  isLoading,
  onRegenerate,
}) => {
  if (isLoading) {
    return (
      <div className="generation-results loading">
        <div className="loading-spinner"></div>
        <h3>Generating your images...</h3>
        <p>This usually takes 30-60 seconds</p>
        <div className="loading-progress">
          <div className="loading-progress-bar"></div>
        </div>
      </div>
    );
  }

  if (!result) {
    return null;
  }

  if (result.status === 'failed') {
    return (
      <div className="generation-results error">
        <div className="error-icon">⚠️</div>
        <h3>Generation Failed</h3>
        <p>{result.error || 'An error occurred during generation. Please try again.'}</p>
        {onRegenerate && (
          <button onClick={onRegenerate} className="btn btn-secondary">
            Try Again
          </button>
        )}
      </div>
    );
  }

  if (result.status === 'completed' && result.images) {
    return (
      <div className="generation-results success">
        <div className="results-header">
          <h3>Generated Images</h3>
          {onRegenerate && (
            <button onClick={onRegenerate} className="btn btn-secondary">
              Regenerate
            </button>
          )}
        </div>

        <div className="results-grid">
          {result.images.map((image) => (
            <div key={image.id} className="result-image-card">
              <img src={image.url} alt="Generated image" />
              <div className="result-image-actions">
                <a
                  href={image.url}
                  download={`generated-${image.id}.jpg`}
                  className="btn btn-small"
                >
                  Download
                </a>
              </div>
            </div>
          ))}
        </div>

        {result.prompt && (
          <div className="result-metadata">
            <h4>Prompt Used</h4>
            <p className="result-prompt">{result.prompt}</p>
          </div>
        )}

        {result.exampleImages && result.exampleImages.length > 0 && (
          <div className="result-metadata">
            <h4>Example Images Used</h4>
            <div className="example-images-preview">
              {result.exampleImages.map((url, index) => (
                <img
                  key={index}
                  src={url}
                  alt={`Example ${index + 1}`}
                  className="example-image-thumb"
                />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return null;
};
