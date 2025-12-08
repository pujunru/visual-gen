# Visual Gen Backend

Backend service for the AI Asset Generator application, built with NestJS.

## Features

-   **Style Model Management**: Create and store custom "Design System" models (stored as Base64 images for demo purposes).
-   **Image Generation**: Integrates with Google Gemini (Imagen 3) to generate UI assets based on prompts and style models.
-   **History**: Tracks generation history.
-   **Database**: SQLite with TypeORM for persistence.

## Prerequisites

-   Node.js (v18+)
-   Gemini API Key (for real image generation)

## Installation

```bash
$ npm install
```

## Environment Variables

Create a `.env` file in the `backend` root (optional for mock mode, required for real generation):

```env
GEMINI_API_KEY=your_gemini_api_key_here
PORT=8080
```

## Running the app

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## API Endpoints

### Style Models
-   `GET /style-models`: List all saved style models.
-   `POST /style-models`: Create a new style model.
    -   Body: `{ name: string, description: string, trainingImages: string[] }`

### Generation
-   `POST /generate`: Generate an image.
    -   Body: `{ prompt: string, styleModelId?: string }`
-   `GET /generate`: Get generation history.

## Notes

-   **Upload Limit**: The JSON body limit is set to **50MB** to support Base64 image uploads during Style Model creation.
-   **Mock Mode**: If no valid `GEMINI_API_KEY` is provided, the service defaults to high-quality mock responses to ensure the UI flow is testable.
