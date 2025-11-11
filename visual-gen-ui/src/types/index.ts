export interface ExampleImage {
  id: string;
  file: File;
  preview: string;
}

export interface GenerationRequest {
  prompt: string;
  exampleImages: File[];
  outputCount?: number;
  aspectRatio?: string;
}

export interface GeneratedImage {
  id: string;
  url: string;
}

export interface GenerationResult {
  id: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  images?: GeneratedImage[];
  error?: string;
  prompt?: string;
  exampleImages?: string[];
  createdAt: Date;
}
