import express from 'express'
import { upload } from '../middleware/upload.js'
import { detectFace } from '../services/faceDetectionService.js'

const router = express.Router()

// Validate uploaded image (face detection)
router.post('/validate', upload.single('image'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file provided' })
    }

    // In a real implementation, you would use a face detection service
    // For now, we'll do basic validation
    const hasFace = await detectFace(req.file.path)

    if (!hasFace) {
      return res.status(400).json({ 
        message: 'No face detected in the image. Please upload a photo with a clear face.' 
      })
    }

    res.json({ 
      message: 'Image validated successfully',
      filename: req.file.filename,
    })
  } catch (error) {
    next(error)
  }
})

export default router

