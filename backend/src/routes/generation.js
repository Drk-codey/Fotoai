import express from 'express'
import rateLimit from 'express-rate-limit'
import { authenticate } from '../middleware/auth.js'
import { upload } from '../middleware/upload.js'
import Generation from '../models/Generation.js'
import Template from '../models/Template.js'
import { generateImage } from '../services/aiService.js'
import { uploadToStorage } from '../services/storageService.js'

const router = express.Router()

// Rate limiting: 10 generations per hour per user
const generationLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 10,
  message: 'Too many generation requests, please try again later.',
})

// Generate image
router.post(
  '/',
  authenticate,
  generationLimiter,
  upload.single('image'),
  async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: 'No image file provided' })
      }

      const { templateId } = req.body
      if (!templateId) {
        return res.status(400).json({ message: 'Template ID is required' })
      }

      const template = await Template.findById(templateId)
      if (!template) {
        return res.status(404).json({ message: 'Template not found' })
      }

      // Upload original image to storage
      const originalImageUrl = await uploadToStorage(req.file, 'originals')

      // Generate image using AI service
      const generatedImageUrl = await generateImage(
        req.file.path,
        template,
        req.user.uid
      )

      // Save generation to database
      const generation = new Generation({
        userId: req.user.uid,
        templateId: template._id,
        originalImageUrl,
        generatedImageUrl,
        status: 'completed',
        metadata: {
          prompt: template.prompt,
          model: process.env.AI_MODEL || 'mock',
        },
      })

      await generation.save()

      res.json({
        id: generation._id,
        imageUrl: generatedImageUrl,
        message: 'Image generated successfully',
      })
    } catch (error) {
      next(error)
    }
  }
)

// Get user's generation history (must come before /:id route)
router.get('/', authenticate, async (req, res, next) => {
  try {
    const generations = await Generation.find({ userId: req.user.uid })
      .populate('templateId', 'imageUrl category prompt')
      .sort({ createdAt: -1 })
      .limit(50)

    res.json(generations)
  } catch (error) {
    next(error)
  }
})

// Get single generation
router.get('/:id', authenticate, async (req, res, next) => {
  try {
    const generation = await Generation.findOne({
      _id: req.params.id,
      userId: req.user.uid,
    }).populate('templateId')

    if (!generation) {
      return res.status(404).json({ message: 'Generation not found' })
    }

    res.json(generation)
  } catch (error) {
    next(error)
  }
})

// Delete generation
router.delete('/:id', authenticate, async (req, res, next) => {
  try {
    const generation = await Generation.findOne({
      _id: req.params.id,
      userId: req.user.uid,
    })

    if (!generation) {
      return res.status(404).json({ message: 'Generation not found' })
    }

    await Generation.deleteOne({ _id: req.params.id })
    res.json({ message: 'Generation deleted successfully' })
  } catch (error) {
    next(error)
  }
})

export default router

