import React, { createContext, useContext, useState, type ReactNode } from 'react';
import type { GenerationRequest, GenerationResult } from '../types';
import { api } from '../services/api';

interface GenerationContextType {
  prompt: string;
  setPrompt: (prompt: string) => void;
  exampleImages: File[];
  setExampleImages: (images: File []) => void;
  addExampleImages: (newImages: File[]) => void;
  removeExampleImage: (index: number) => void;
  isGenerating: boolean;
  generateImages: () => Promise<void>;
  history: GenerationResult[];
  addToHistory: (result: GenerationResult) => void;
  error: string | null;
  settings: {
    aspectRatio: string;
    outputCount: number;
  };
  updateSettings: (settings: Partial<{ aspectRatio: string; outputCount: number }>) => void;
}

const GenerationContext = createContext<GenerationContextType | undefined>(undefined);

export const GenerationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [prompt, setPrompt] = useState('');
  const [exampleImages, setExampleImagesState] = useState<File[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [history, setHistory] = useState<GenerationResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [settings, setSettings] = useState({
    aspectRatio: '1:1',
    outputCount: 1,
  });

  const setExampleImages = (images: File[]) => {
      setExampleImagesState(images);
  };

  const addExampleImages = (newImages: File[]) => {
    // Limit total to 5
    setExampleImagesState(prev => [...prev, ...newImages].slice(0, 5));
  };

  const removeExampleImage = (index: number) => {
    setExampleImagesState(prev => prev.filter((_, i) => i !== index));
  };

  const updateSettings = (newSettings: Partial<typeof settings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  const addToHistory = (result: GenerationResult) => {
    setHistory(prev => [result, ...prev]);
  };

  const generateImages = async () => {
    if (!prompt.trim() && exampleImages.length === 0) {
      setError('Please provide a prompt or example images.');
      return;
    }

    setIsGenerating(true);
    setError(null);

    try {
      const request: GenerationRequest = {
        prompt,
        exampleImages,
        aspectRatio: settings.aspectRatio,
        outputCount: settings.outputCount,
      };
      
      const result = await api.generateImage(request);
      addToHistory(result);
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Failed to generate images');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <GenerationContext.Provider
      value={{
        prompt,
        setPrompt,
        exampleImages,
        setExampleImages,
        addExampleImages,
        removeExampleImage,
        isGenerating,
        generateImages,
        history,
        addToHistory,
        error,
        settings,
        updateSettings,
      }}
    >
      {children}
    </GenerationContext.Provider>
  );
};

export const useGeneration = () => {
  const context = useContext(GenerationContext);
  if (!context) {
    throw new Error('useGeneration must be used within a GenerationProvider');
  }
  return context;
};
