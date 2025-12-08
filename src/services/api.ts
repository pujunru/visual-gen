import axios, { AxiosError } from 'axios';
import { toast } from '../lib/toast';

const API_URL = 'http://localhost:8080';

export interface StyleModel {
  id: string;
  name: string;
  description: string;
  trainingImagesJson: string; // JSON string of array
  status: string;
}

export interface AnalysisResult {
    description: string;
    tags: string[];
}

export interface Generation {
  id: string;
  prompt: string;
  imageUrl: string;
  styleModelId?: string;
  createdAt: string;
}

// Create axios instance
const client = axios.create({
  baseURL: API_URL,
});

// Add interceptor for global error handling
client.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (!error.response) {
      // Network error (backend probably down)
      toast.error('Unable to connect to server. Please check your connection.');
    } else {
      // Backend returned error code
      // We can inspect status code here
      const message = (error.response.data as { message?: string })?.message || error.message || 'An unexpected error occurred';
      toast.error(message);
    }
    return Promise.reject(error);
  }
);

export const api = {
  // Style Models
  createStyleModel: async (name: string, description: string, trainingImages: string[]) => {
    const response = await client.post('/style-models', {
      name,
      description,
      trainingImages,
    });
    return response.data;
  },

  getStyleModels: async () => {
    const response = await client.get<StyleModel[]>('/style-models');
    return response.data;
  },

  analyzeStyle: async (images: string[]) => {
      const response = await client.post<AnalysisResult>('/generate/analyze', { images });
      return response.data;
  },

  // Generation
  generateImage: async (prompt: string, styleModelId?: string) => {
    // Longer timeout for generation
    const response = await client.post<Generation>('/generate', {
      prompt,
      styleModelId,
    }, { timeout: 60000 });
    return response.data;
  },

  getHistory: async () => {
    const response = await client.get<Generation[]>('/generate');
    return response.data;
  }
};
