import React from 'react';
import './PromptInput.css';

interface PromptInputProps {
  value: string;
  onChange: (value: string) => void;
  maxLength?: number;
}

export const PromptInput: React.FC<PromptInputProps> = ({
  value,
  onChange,
  maxLength = 500,
}) => {
  const characterCount = value.length;
  const isNearLimit = characterCount > maxLength * 0.8;
  const isOverLimit = characterCount > maxLength;

  return (
    <div className="prompt-input">
      <label htmlFor="prompt" className="prompt-label">
        Prompt
      </label>
      <p className="prompt-description">
        Describe what you want to generate. The AI will combine your prompt with the style from your example images.
      </p>

      <textarea
        id="prompt"
        className={`prompt-textarea ${isOverLimit ? 'over-limit' : ''}`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="E.g., 'a cat sitting on a windowsill', 'modern office workspace with plants', 'product shot of a red sports car'..."
        rows={4}
        maxLength={maxLength}
      />

      <div className="prompt-footer">
        <span className={`character-count ${isNearLimit ? 'near-limit' : ''} ${isOverLimit ? 'over-limit' : ''}`}>
          {characterCount} / {maxLength}
        </span>

        {value.length === 0 && (
          <span className="prompt-hint">
            💡 Be specific about what you want to create
          </span>
        )}
      </div>
    </div>
  );
};
