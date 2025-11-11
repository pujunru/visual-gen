import OpenAI from 'openai';
import type { GenerationRequest, GenerationResult } from '../types';

class ImageGenerationAPI {
  private openai: OpenAI | null = null;

  constructor() {
    const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

    if (!apiKey || apiKey === 'your-openai-api-key-here') {
      console.warn('OpenAI API key not configured. Please set VITE_OPENAI_API_KEY in .env file');
      return;
    }

    this.openai = new OpenAI({
      apiKey,
      dangerouslyAllowBrowser: true, // Note: In production, use a backend proxy
    });
  }

  /**
   * Map aspect ratio to image size format
   */
  private mapAspectRatioToSize(aspectRatio: string): '1024x1024' | '1024x1536' | '1536x1024' {
    switch (aspectRatio) {
      case '16:9':
      case '4:3':
        return '1536x1024'; // Landscape
      case '9:16':
        return '1024x1536'; // Portrait
      case '1:1':
      default:
        return '1024x1024'; // Square
    }
  }

  /**
   * Generate images using gpt-image-1 with example images as input
   */
  async generateImage(request: GenerationRequest): Promise<GenerationResult> {
    if (!this.openai) {
      throw new Error('OpenAI API not configured. Please add VITE_OPENAI_API_KEY to your .env file');
    }

    try {
      // Determine image size from aspect ratio
      const size = this.mapAspectRatioToSize(request.aspectRatio || '1:1');
      const count = Math.min(request.outputCount || 1, 4); // Limit to 4 max

      const generationPromises = Array.from({ length: count }, async (_, index) => {
        try {
          let response;

          // If example images provided, use images.edit endpoint
          if (request.exampleImages.length > 0) {
            // Limit to 10 images as per API limit
            const imagesToUse = request.exampleImages.slice(0, 10);

            response = await this.openai!.images.edit({
              model: 'gpt-image-1',
              image: imagesToUse, // Pass array of File objects
              prompt: request.prompt,
              size,
              n: 1,
            });
          } else {
            // If no example images, use standard generation
            response = await this.openai!.images.generate({
              model: 'gpt-image-1',
              prompt: request.prompt,
              size,
              n: 1,
            });
          }

          if (!response.data || response.data.length === 0) {
            throw new Error('No image data returned from OpenAI');
          }

          // Handle both URL and b64_json responses
          const imageData = response.data[0];
          let imageUrl: string;

          if (imageData.url) {
            imageUrl = imageData.url;
          } else if (imageData.b64_json) {
            // Convert b64_json to data URL
            imageUrl = `data:image/png;base64,${imageData.b64_json}`;
          } else {
            throw new Error('No image URL or data returned from OpenAI');
          }

          return {
            id: `${this.generateId()}-${index}`,
            url: imageUrl,
          };
        } catch (error: any) {
          console.error(`Error generating image ${index + 1}:`, error);
          throw error;
        }
      });

      // Generate all images in parallel
      const images = await Promise.all(generationPromises);

      const result: GenerationResult = {
        id: this.generateId(),
        status: 'completed',
        images,
        prompt: request.prompt,
        exampleImages: request.exampleImages.map(file => URL.createObjectURL(file)),
        createdAt: new Date(),
      };

      return result;
    } catch (error: any) {
      console.error('Generation error:', error);

      // Handle specific OpenAI errors
      if (error?.status === 401) {
        throw new Error('Invalid OpenAI API key. Please check your .env file');
      } else if (error?.status === 429) {
        throw new Error('Rate limit exceeded. Please try again later');
      } else if (error?.status === 400) {
        throw new Error(`Invalid request: ${error?.message || 'Please check your inputs'}`);
      } else if (error?.status === 404) {
        throw new Error('Model not found. Please verify the model name is correct');
      }

      throw new Error(error?.message || 'Generation failed. Please try again.');
    }
  }

  /**
   * Generate a random ID
   */
  private generateId(): string {
    return `gen-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

export const api = new ImageGenerationAPI();
