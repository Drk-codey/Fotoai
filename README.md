# FotoAI - AI-Powered Image Generation Platform

FotoAI is an intuitive web platform that simplifies AI image generation by allowing users to upload a reference photo and select from a curated catalogue of pre-existing AI-generated template images. The app generates personalized images where the user's facial features seamlessly replace those in the selected template.

## Features

- **Curated Image Catalogue**: Browse 100+ high-quality AI-generated template images across multiple categories
- **Face Detection**: Automatic face detection on uploaded images
- **AI Image Generation**: Generate personalized images using face-swapping technology
- **User Accounts**: Firebase Authentication for secure user management
- **Generation History**: Save and manage your generated images
- **Responsive Design**: Beautiful, modern UI with dark mode support
- **Search & Filter**: Find templates by category, keywords, or popularity

## Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for build tooling
- Tailwind CSS for styling
- React Router for navigation
- React Query for data fetching
- Firebase Auth for authentication
- Face-api.js for face detection
- Zustand for state management

### Backend
- Node.js with Express
- MongoDB with Mongoose
- Firebase Admin SDK
- Multer for file uploads
- Express Rate Limiting
- Support for Replicate and Stability AI APIs

## Prerequisites

- Node.js 18+ and npm
- MongoDB (local or cloud instance)
- Firebase project (for authentication and storage)
- (Optional) Replicate API token or Stability AI API key for AI generation

## Installation

### 1. Clone the repository

```bash
git clone <repository-url>
cd Fotoai
```

### 2. Install dependencies

```bash
# Install root dependencies
npm install

# Install all dependencies (frontend + backend)
npm run install:all
```

### 3. Set up environment variables

#### Backend (.env)

Create `backend/.env` file:

```env
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# MongoDB
MONGODB_URI=mongodb://localhost:27017/fotoai

# Firebase Admin
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_CLIENT_EMAIL=your-client-email@your-project.iam.gserviceaccount.com
FIREBASE_PRIVATE_KEY=your-private-key

# AI Services (set to true for mock mode)
AI_MOCK_MODE=true

# Optional: Replicate API
REPLICATE_API_TOKEN=your-replicate-api-token

# Optional: Stability AI API
STABILITY_API_KEY=your-stability-api-key
```

#### Frontend (.env)

Create `frontend/.env` file:

```env
VITE_API_BASE_URL=http://localhost:5000/api

VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-auth-domain
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-storage-bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
```

### 4. Set up Firebase

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project or use an existing one
3. Enable Authentication (Email/Password)
4. Create a Storage bucket
5. Generate a service account key:
   - Go to Project Settings > Service Accounts
   - Click "Generate New Private Key"
   - Use the values in your backend `.env` file

### 5. Set up MongoDB

#### Local MongoDB:
```bash
# Install MongoDB locally or use Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

#### MongoDB Atlas (Cloud):
- Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Get your connection string and add it to `MONGODB_URI`

### 6. Seed the database

```bash
cd backend
npm run seed
```

This will populate the database with 100+ template images.

### 7. Set up face detection models (optional)

For face detection to work properly, you need to download face-api.js models:

```bash
# Create models directory in public folder
mkdir -p frontend/public/models

# Download models from: https://github.com/justadudewhohacks/face-api.js-models
# Place the following files in frontend/public/models/:
# - tiny_face_detector_model-weights_manifest.json
# - tiny_face_detector_model-shard1
# - face_landmark_68_model-weights_manifest.json
# - face_landmark_68_model-shard1
# - face_recognition_model-weights_manifest.json
# - face_recognition_model-shard1
```

Alternatively, you can use the CDN version by modifying `frontend/src/lib/faceDetection.ts`.

## Running the Application

### Development Mode

Run both frontend and backend concurrently:

```bash
npm run dev
```

Or run them separately:

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

### Production Build

```bash
# Build both
npm run build

# Start backend
cd backend
npm start
```

## Project Structure

```
Fotoai/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # React components
│   │   │   ├── catalogue/   # Catalogue-related components
│   │   │   ├── generate/    # Generation components
│   │   │   ├── history/     # History components
│   │   │   ├── layout/      # Layout components
│   │   │   └── ui/          # Reusable UI components
│   │   ├── lib/             # Utilities and services
│   │   ├── pages/           # Page components
│   │   ├── store/           # State management
│   │   └── App.tsx          # Main app component
│   ├── public/              # Static assets
│   └── package.json
├── backend/                  # Express backend
│   ├── src/
│   │   ├── config/          # Configuration files
│   │   ├── middleware/      # Express middleware
│   │   ├── models/          # MongoDB models
│   │   ├── routes/          # API routes
│   │   ├── scripts/         # Utility scripts
│   │   ├── services/        # Business logic services
│   │   └── server.js        # Entry point
│   ├── uploads/             # Uploaded files (gitignored)
│   └── package.json
└── package.json             # Root package.json
```

## API Endpoints

### Catalogue
- `GET /api/catalogue` - Get all templates (with pagination, filters)
- `GET /api/catalogue/:id` - Get single template

### Generation
- `POST /api/generate` - Generate image (requires auth)
- `GET /api/generations` - Get user's generation history (requires auth)
- `GET /api/generations/:id` - Get single generation (requires auth)
- `DELETE /api/generations/:id` - Delete generation (requires auth)

### Upload
- `POST /api/upload/validate` - Validate uploaded image (face detection)

### Auth
- `GET /api/auth/verify` - Verify authentication token

## AI Integration

### Mock Mode (Default)

By default, the app runs in mock mode (`AI_MOCK_MODE=true`), which returns the template image without actual face swapping. This is useful for development and testing.

### Replicate API

1. Sign up at [Replicate](https://replicate.com/)
2. Get your API token
3. Set `REPLICATE_API_TOKEN` in backend `.env`
4. Set `AI_MOCK_MODE=false`

### Stability AI

1. Sign up at [Stability AI](https://platform.stability.ai/)
2. Get your API key
3. Set `STABILITY_API_KEY` in backend `.env`
4. Set `AI_MOCK_MODE=false`

## Deployment

### Frontend (Vercel/Netlify)

1. Build the frontend:
```bash
cd frontend
npm run build
```

2. Deploy the `dist` folder to Vercel or Netlify
3. Set environment variables in your hosting platform

### Backend (Heroku/Railway/Render)

1. Set up your MongoDB database (MongoDB Atlas recommended)
2. Set up Firebase Admin credentials
3. Deploy to your platform:
   - Heroku: Use the `backend` folder as the root
   - Railway/Render: Point to the `backend` folder
4. Set all environment variables
5. Run the seed script after deployment

### Environment Variables for Production

Make sure to set all required environment variables in your hosting platform's dashboard.

## Security Features

- Rate limiting on generation endpoints (10 requests/hour)
- File upload validation (type and size)
- Input sanitization
- CORS configuration
- Helmet.js for security headers
- Firebase Authentication for secure user management

## Testing

```bash
# Frontend tests (when implemented)
cd frontend
npm test

# Backend tests (when implemented)
cd backend
npm test
```

## Troubleshooting

### Face Detection Not Working
- Ensure face-api.js models are in `frontend/public/models/`
- Check browser console for errors
- Try using a clearer image with a visible face

### MongoDB Connection Issues
- Check if MongoDB is running (local) or connection string is correct (cloud)
- Verify network connectivity

### Firebase Authentication Errors
- Verify Firebase configuration in `.env`
- Check Firebase project settings
- Ensure Authentication is enabled in Firebase Console

### AI Generation Not Working
- Check if `AI_MOCK_MODE` is set correctly
- Verify API tokens are valid
- Check backend logs for errors

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Support

For issues and questions, please open an issue on GitHub.

---

Built with ❤️ using React, TypeScript, Node.js, and AI technologies.

