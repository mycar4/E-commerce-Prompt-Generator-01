# E-commerce Prompt Generator for VibeCoding

## Project Overview
This is a React + TypeScript application that generates detailed prompts for requesting e-commerce websites from VibeCoding. The app uses Google's Gemini AI to analyze website styles and suggest design guidelines.

## Architecture
- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS (via CDN)
- **AI Integration**: Google Gemini AI via @google/genai
- **Build Tool**: Vite 6.x
- **Deployment**: Configured for Replit autoscale

## Key Features
- Multi-step form for gathering e-commerce requirements
- Website style analysis using Gemini AI
- Style guide generation for different product categories
- Payment gateway configuration options
- Korean and English prompt generation

## Environment Setup (Completed)
- ✅ Node.js 20 installed
- ✅ Dependencies installed via npm
- ✅ Vite configured for Replit (host: 0.0.0.0, port: 5000)
- ✅ Frontend workflow configured and running
- ✅ Deployment settings configured (autoscale)

## Configuration Files
- `vite.config.ts`: Updated for Replit environment with proper host/port binding
- `package.json`: Contains all project dependencies
- `index.html`: Uses CDN imports for React and Tailwind CSS

## API Integration
The app requires a GEMINI_API_KEY environment variable for the AI features to work. The key should be set up through Replit's secrets management.

## Recent Changes (Sept 16, 2025)
- Fixed Vite configuration for Replit compatibility
- Configured server to bind to 0.0.0.0:5000
- Resolved module resolution issues with ESM imports
- Set up production deployment configuration
- Configured Frontend workflow for development server

## Project Structure
```
├── components/          # React components
│   ├── icons/          # Icon components
│   ├── Step1BrandInfo.tsx
│   ├── Step2Payment.tsx
│   ├── Step3Style.tsx
│   ├── Step4Result.tsx
│   └── StepIndicator.tsx
├── hooks/              # Custom React hooks
├── services/           # API services (Gemini AI)
├── App.tsx            # Main application component
├── index.tsx          # Application entry point
├── types.ts           # TypeScript type definitions
└── vite.config.ts     # Vite configuration
```

## Development
- Frontend runs on port 5000
- Hot reloading enabled via Vite
- Tailwind CSS for styling
- TypeScript for type safety