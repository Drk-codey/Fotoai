# FotoAI Quick Start Guide

Get FotoAI up and running in 5 minutes!

## Prerequisites Check

- [ ] Node.js 18+ installed
- [ ] MongoDB running (local or Atlas)
- [ ] Firebase project created

## Quick Setup

### 1. Install Dependencies

```bash
npm run install:all
```

### 2. Configure Environment

Copy the example files:

```bash
# Backend
cp backend/.env.example backend/.env

# Frontend  
cp frontend/.env.example frontend/.env
```

Edit both `.env` files with your configuration.

### 3. Start MongoDB

**Local:**
```bash
# Using Docker
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

**Or use MongoDB Atlas** (cloud) - just update `MONGODB_URI` in `backend/.env`

### 4. Seed Database

```bash
cd backend
npm run seed
```

### 5. Run the App

```bash
# From root directory
npm run dev
```

That's it! Open http://localhost:3000 in your browser.

## Mock Mode (No API Keys Needed)

By default, the app runs in **mock mode** which doesn't require AI API keys. It will:
- Accept uploads and detect faces
- Show templates
- Return template images as "generated" images (for testing)

To use real AI generation:
1. Get API keys from Replicate or Stability AI
2. Add them to `backend/.env`
3. Set `AI_MOCK_MODE=false`

## Troubleshooting

**MongoDB connection error?**
- Check if MongoDB is running
- Verify `MONGODB_URI` in `.env`

**Firebase auth not working?**
- Verify Firebase config in `frontend/.env`
- Check Firebase Console > Authentication is enabled

**Face detection not working?**
- Models are loaded from CDN by default
- Check browser console for errors
- Try a clearer image with visible face

## Next Steps

- Read the full [README.md](README.md) for detailed setup
- Check [CONTRIBUTING.md](CONTRIBUTING.md) to contribute
- Customize templates in the database
- Add your own AI models

Happy generating! 🎨

