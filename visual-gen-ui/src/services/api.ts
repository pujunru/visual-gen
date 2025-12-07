import OpenAI from 'openai';
import type { GenerationRequest, GenerationResult } from '../types';

// Toggle this to false to force real API usage
const USE_MOCK_SERVICE = true;

class ImageGenerationAPI {
  private openai: OpenAI | null = null;
  private mockDelay = 2000;

  constructor() {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

    // Only initialize OpenAI if Key is present and we are not forcing mock
    if (apiKey && apiKey !== 'your-openai-api-key-here') {
      this.openai = new OpenAI({
        apiKey,
        dangerouslyAllowBrowser: true, 
      });
    }
  }

  /**
   * Main generation function
   */
  async generateImage(request: GenerationRequest): Promise<GenerationResult> {
    if (USE_MOCK_SERVICE || !this.openai) {
      console.log('Using Mock Service for Generation');
      return this.generateMockImage(request);
    }

    // Real API Output - Using DALL-E 3 Standard
    try {
      const response = await this.openai.images.generate({
        model: 'dall-e-3',
        prompt: request.prompt,
        n: 1,
        size: '1024x1024',
        response_format: 'url',
      });

      if (!response.data || response.data.length === 0 || !response.data[0].url) {
        throw new Error('No image returned from OpenAI');
      }

      return {
        id: this.generateId(),
        status: 'completed',
        images: [{ 
            id: this.generateId() + '-1',
            url: response.data[0].url 
        }],
        prompt: request.prompt,
        exampleImages: request.exampleImages.map(f => URL.createObjectURL(f)),
        createdAt: new Date(),
      };

    } catch (error: any) {
        console.error("OpenAI Error", error);
        throw new Error(error?.message || 'Generation Failed');
    }
  }

  private async generateMockImage(request: GenerationRequest): Promise<GenerationResult> {
    await new Promise(resolve => setTimeout(resolve, this.mockDelay));

    // Array of high-quality placeholder images for demo
    const mockImages = [
      'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=1974&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=2070&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop'
    ];

    const randomImage = mockImages[Math.floor(Math.random() * mockImages.length)];

    return {
      id: this.generateId(),
      status: 'completed',
      images: [{ id: 'mock-img-1', url: randomImage }],
      prompt: request.prompt || "A visual masterpiece",
      exampleImages: request.exampleImages.map(f => URL.createObjectURL(f)),
      createdAt: new Date(),
    };
  }

  private generateId(): string {
    return `gen-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

export const api = new ImageGenerationAPI();
