# Visual Gen UI

AI Image Generation interface built with React, TypeScript, and Vite. This application uses **OpenAI's gpt-image-1** model to generate images based on text prompts with example images as direct inputs.

## Features

- **Prompt Input**: Enter a text description of what you want to generate
- **Example Image Upload** (Optional): Upload 1-5 example images as direct inputs to the model
  - Images are passed directly to the generation model
  - Drag-and-drop support
  - Image preview with thumbnails
  - File validation (type and size limits)
- **Image Generation**: Generate 1-4 images using gpt-image-1
- **Results Display**: View generated images with download capabilities
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **OpenAI Integration**: Direct integration with OpenAI API

## Technology Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **OpenAI SDK** - gpt-image-1 for image generation with image inputs
- **CSS3** - Styling with modern features

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- **OpenAI API Key** - Get one at https://platform.openai.com/api-keys

### Installation

1. Clone or download this repository

2. Install dependencies:
```bash
npm install
```

3. **Configure OpenAI API Key**:
   - Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   - Open `.env` and add your OpenAI API key:
   ```
   VITE_OPENAI_API_KEY=sk-your-actual-api-key-here
   ```

4. Start the development server:
```bash
npm run dev
```

5. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # React components
│   ├── ImageUpload.tsx     # Image upload with drag-and-drop
│   ├── PromptInput.tsx     # Text prompt input
│   └── GenerationResults.tsx # Display generated images
├── pages/              # Page components
│   └── Generate.tsx       # Main generation page
├── services/           # API and services
│   └── api.ts            # OpenAI API integration
├── types/              # TypeScript type definitions
│   └── index.ts
├── App.tsx            # Root component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## Usage

1. **Enter a Prompt**: Type what you want to generate (e.g., "a modern office workspace with plants")

2. **Upload Example Images (Optional)**: Drag and drop or click to upload 1-5 images to use as reference
   - Example images are passed directly to the model as inputs
   - The model uses these images to guide the generation style
   - Works great for maintaining consistent visual style

3. **Configure Options**:
   - Select number of images to generate (1-4)
   - Choose aspect ratio (Square, Landscape, Portrait, Standard)

4. **Generate**: Click the "Generate Images" button
   - Generation takes 10-30 seconds per image
   - Multiple images are generated in parallel

5. **View Results**: Generated images will appear below with download options

## How It Works

### Image Input Processing
When you upload example images, the app:
1. Uses the `images.edit` endpoint
2. Passes File objects directly to gpt-image-1 as inputs (up to 10 images)
3. The model uses these images as visual reference for generation

### Image Generation
The prompt and example images are sent to gpt-image-1:
- **Model**: gpt-image-1 (supports image inputs via `images.edit` endpoint)
- **Sizes**: 1024x1024 (Square), 1536x1024 (Landscape), 1024x1536 (Portrait)
- **Image Inputs**: Up to 5 example images via UI (API supports up to 10)
- **Parallel Generation**: Multiple images generated simultaneously for faster results

## Features Implemented

### Image Upload Component
- Multiple file upload (max 5 images)
- Drag-and-drop interface
- Image preview with thumbnails
- File validation (type: image/*, size: max 10MB)
- Individual image removal
- Visual feedback for drag state

### Prompt Input Component
- Multi-line text input
- Character counter (max 500 characters)
- Visual feedback for character limits
- Placeholder suggestions

### Generation Results Component
- Loading state with progress indicator
- Error handling with user-friendly messages
- Generated image grid display
- Download functionality
- Regenerate option
- Display of prompt and example images used

### Generation Page
- Complete workflow integration
- Form validation
- Clear/reset functionality
- Configuration options
- Responsive layout

## Styling

The application uses a modern, gradient-based design:
- Purple gradient background
- Clean white card-based layout
- Smooth transitions and hover effects
- Responsive grid layouts
- Mobile-optimized interface

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Important Notes

### 🔐 Security Considerations
⚠️ **This implementation makes API calls directly from the browser** using `dangerouslyAllowBrowser: true`. This approach is suitable for:
- **Local development and testing**
- **Personal projects**
- **Prototypes and demos**

**For production applications**, you should:
1. Create a backend API that proxies requests to OpenAI
2. Store the API key securely on the server (never in the client)
3. Implement rate limiting and authentication
4. Add usage quotas per user
5. Monitor and log API usage

### 💰 Cost Considerations
OpenAI API usage incurs costs. Pricing for gpt-image-1-mini will vary based on:
- Number of images generated
- Image resolution
- Number of input images provided

Monitor your usage at: https://platform.openai.com/usage

**Important**: Check the latest pricing at https://openai.com/pricing

### 🚀 Production Deployment Recommendations
1. **Use a Backend Proxy**: Never expose API keys in frontend code
2. **Add User Authentication**: Prevent abuse and track usage per user
3. **Set Rate Limits**: Limit requests per user/IP address
4. **Error Handling**: Implement retry logic with exponential backoff
5. **Image Storage**: Store generated images in cloud storage (S3, etc.)
6. **Content Moderation**: Implement additional content filtering
7. **Implement Caching**: Cache results when appropriate to reduce costs

### 🔧 Environment Variables
- `VITE_OPENAI_API_KEY`: Your OpenAI API key (required)
- Vite only exposes variables prefixed with `VITE_` to the client

## Troubleshooting

### API Key Issues
- **Error: "OpenAI API not configured"**
  - Make sure you've created a `.env` file
  - Verify `VITE_OPENAI_API_KEY` is set correctly
  - Restart the dev server after changing `.env`

- **Error: "Invalid OpenAI API key"**
  - Check your API key at https://platform.openai.com/api-keys
  - Ensure the key starts with `sk-`
  - Verify the key has proper permissions

### Generation Errors
- **Rate limit exceeded**: Wait a few minutes and try again
- **Invalid prompt**: DALL-E has content policy restrictions
- **Network errors**: Check your internet connection

## License

MIT
