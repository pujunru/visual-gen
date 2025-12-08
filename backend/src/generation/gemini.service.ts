import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenAI } from '@google/genai';
import * as fs from 'fs';
import * as path from 'path';
import { StyleModelsService } from '../style-models/style-models.service';

@Injectable()
export class GeminiService {
  private genAI: GoogleGenAI;
  private readonly logger = new Logger(GeminiService.name);

  constructor(
    private configService: ConfigService,
    private styleModelsService: StyleModelsService,
  ) {
    const apiKey = this.configService.get<string>('GEMINI_API_KEY');
    if (apiKey) {
      // Initialize the new Google GenAI SDK
      this.genAI = new GoogleGenAI({ apiKey });
    } else {
      this.logger.warn('GEMINI_API_KEY not found. Real generation disabled.');
    }
  }

  async generateImage(prompt: string, styleId?: string): Promise<string> {
    if (!this.genAI) {
      throw new Error('GEMINI_API_KEY not set. Cannot generate real image.');
    }

    try {
      let finalPrompt = prompt;
      if (styleId) {
        const style = await this.styleModelsService.findOne(styleId);
        if (style) {
          this.logger.log(`Applying style: ${style.name}`);
          finalPrompt = `${prompt}. \n\nStyle Description: ${style.name}. ${style.description || ''}. \nMake sure to follow this style strictly.`;
        }
      }

      this.logger.log(`Generating image with Gemini 3 Pro for: ${finalPrompt}`);

      // Call Gemini 3 Pro Image via generateContent
      const response = await this.genAI.models.generateContent({
        model: 'gemini-3-pro-image-preview',
        contents: [{ text: finalPrompt }],
        config: {
          responseModalities: ['IMAGE'],
        },
      });

      // Extract image data from the response parts
      // Expected structure: response.candidates[0].content.parts[...].inlineData
      const candidates = response.candidates;
      if (!candidates || candidates.length === 0) {
        throw new Error('No candidates returned from API');
      }

      const parts = candidates[0].content?.parts;
      if (!parts || parts.length === 0) {
        throw new Error('No content parts returned from API');
      }

      // Find the part with inlineData (image)
      const imagePart = parts.find((p) => p.inlineData && p.inlineData.data);
      if (!imagePart || !imagePart.inlineData || !imagePart.inlineData.data) {
        throw new Error('No image data found in response parts');
      }

      const imgBytes = imagePart.inlineData.data;
      const buffer = Buffer.from(imgBytes, 'base64');

      // Save to disk
      const filename = `gen-${Date.now()}-${Math.random().toString(36).substring(7)}.png`;
      const uploadDir = path.join(process.cwd(), 'uploads');

      // Ensure directory exists (it should, but just in case)
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }

      const filePath = path.join(uploadDir, filename);
      fs.writeFileSync(filePath, buffer);

      const imageUrl = `http://localhost:8080/uploads/${filename}`;
      this.logger.log(`Image saved to ${filePath}, returning ${imageUrl}`);

      return imageUrl;
    } catch (error) {
      this.logger.error('Gemini 3 generation failed', error);
      throw error;
    }
  }
  async analyzeImages(
    base64Images: string[],
  ): Promise<{ description: string; tags: string[] }> {
    if (!this.genAI) {
      throw new Error('GEMINI_API_KEY not set. Cannot analyze images.');
    }

    try {
      this.logger.log(
        `Analyzing ${base64Images.length} images for style inference...`,
      );

      // In @google/genai, it's different. We can use models.generateContent
      // But wait, @google/genai is the new SDK.
      // https://googleapis.github.io/google-cloudevents-nodejs/modules/google_events_cloud_audit_v1.html
      // Actually checking the previous tasks, I used `this.genAI.models.generateImages`.
      // For text/multimodal generation:

      const prompt = `Analyze these images and provide a detailed description of their visual style.
      Also provide a list of relevant style tags.
      Return the result as a JSON object with the following structure:
      {
        "description": "...",
        "tags": ["tag1", "tag2", ...]
      }`;

      const response = await this.genAI.models.generateContent({
        model: 'gemini-2.0-flash',
        contents: [
          { text: prompt },
          ...base64Images.map((base64) => ({
            inlineData: {
              data: base64.split(',')[1] || base64,
              mimeType: 'image/png',
            },
          })),
        ],
      });

      const responseText = response.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!responseText) throw new Error('No response from Gemini');

      // Clean cleanup potential markdown code blocks
      const cleanJson = responseText
        .replace(/```json/g, '')
        .replace(/```/g, '')
        .trim();

      const parsed = JSON.parse(cleanJson) as {
        description?: string;
        tags?: string[];
      };
      this.logger.log('Style analysis complete', parsed);

      return {
        description:
          parsed.description || 'Analysis failed to produce description.',
        tags: parsed.tags || [],
      };
    } catch (error) {
      this.logger.error('Style analysis failed', error);
      throw error;
    }
  }
}
