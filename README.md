# Visual Gen - AI Asset Generator

A full-stack application for generating UI assets using Google Gemini 3.0 and Imagen 4.0 models. Features a modern, responsive React frontend (Live Canvas) and a NestJS backend.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Framer Motion
- **Backend**: NestJS, TypeORM, SQLite, @google/genai SDK
- **AI Models**: 
  - Image Generation: `gemini-3-pro-image-preview`
  - Style Analysis: `gemini-2.0-flash`
  - Image Generation (Legacy): `imagen-4.0-generate-001`

## Prerequisites

- Node.js (v18+)
- Gemini API Key

## Quick Start

We use a `Makefile` to simplify development workflows.

### 1. Installation

Install dependencies and set up the environment:

```bash
make install
```

This command will:
- Install root and backend dependencies.
- Create a `backend/.env` file from `.env.example` (you must populate `GEMINI_API_KEY` manually afterwards).

### 2. Configuration

Open `backend/.env` and add your API key:

```env
GEMINI_API_KEY=your_api_key_here
```

### 3. Running the App

Start both the backend and frontend concurrently:

```bash
make start
```

- Frontend: [http://localhost:5173](http://localhost:5173)
- Backend: [http://localhost:8080](http://localhost:8080)

## Features

- **Model Studio**: Define style models by uploading example images.
- **Live Canvas**: Generate images using defined styles and prompts.
- **Drive Export**: Review and select generated assets for export.
