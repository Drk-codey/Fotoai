import axios from 'axios'
import fs from 'fs/promises'
import FormData from 'form-data'
import { uploadToStorage, uploadBase64ToStorage } from './storageService.js'

// Mock mode: returns a placeholder image
const MOCK_MODE = process.env.AI_MOCK_MODE === 'true' || (!process.env.REPLICATE_API_TOKEN && !process.env.STABILITY_API_KEY)

export const generateImage = async (originalImagePath, template, userId) => {
  if (MOCK_MODE) {
    console.log('Running in MOCK mode - returning template image')
    // In mock mode, return the template image URL
    return template.imageUrl
  }

  try {
    // Option 1: Replicate API (face-swap model)
    if (process.env.REPLICATE_API_TOKEN) {
      return await generateWithReplicate(originalImagePath, template)
    }

    // Option 2: Stability AI API
    if (process.env.STABILITY_API_KEY) {
      return await generateWithStability(originalImagePath, template)
    }

    // Fallback to mock
    console.warn('No AI API configured, using mock mode')
    return template.imageUrl
  } catch (error) {
    console.error('AI generation error:', error)
    // Fallback to mock on error
    return template.imageUrl
  }
}

const generateWithReplicate = async (originalImagePath, template) => {
  try {
    // Dynamic import for Replicate SDK (optional dependency)
    const replicateModule = await import('replicate').catch(() => null)
    
    if (!replicateModule) {
      console.warn('Replicate SDK not installed. Install with: npm install replicate')
      return template.imageUrl
    }

    const Replicate = replicateModule.default
    const replicate = new Replicate({
      auth: process.env.REPLICATE_API_TOKEN,
    })

    // First, upload images to public URLs (you might need to upload to a CDN first)
    // For now, we'll use a face-swap model that accepts file paths or URLs
    // Note: You may need to adjust the model name based on available models
    const output = await replicate.run(
      'yan-ops/face_swap:a4e0b0e0-5b0e-4b0e-8b0e-0b0e0b0e0b0e',
      {
        input: {
          source_image: originalImagePath,
          target_image: template.imageUrl,
        },
      }
    )

    // Upload result to storage
    if (typeof output === 'string') {
      return await uploadToStorage(output, 'generated')
    } else if (Array.isArray(output) && output[0]) {
      return await uploadToStorage(output[0], 'generated')
    }

    return template.imageUrl
  } catch (error) {
    console.error('Replicate API error:', error)
    return template.imageUrl
  }
}

const generateWithStability = async (originalImagePath, template) => {
  try {
    const formData = new FormData()
    const sourceImageBuffer = await fs.readFile(originalImagePath)
    
    formData.append('image', sourceImageBuffer, {
      filename: 'image.jpg',
      contentType: 'image/jpeg',
    })
    formData.append('text_prompts[0][text]', template.prompt)
    formData.append('cfg_scale', '7')
    formData.append('image_strength', '0.7')

    const response = await axios.post(
      'https://api.stability.ai/v1/generation/stable-diffusion-xl-1024-v1-0/image-to-image',
      formData,
      {
        headers: {
          Authorization: `Bearer ${process.env.STABILITY_API_KEY}`,
          ...formData.getHeaders(),
        },
        responseType: 'arraybuffer',
      }
    )

    // Save the generated image
    const generatedImageBuffer = Buffer.from(response.data)
    const base64 = generatedImageBuffer.toString('base64')
    return await uploadBase64ToStorage(base64, 'generated')
  } catch (error) {
    console.error('Stability AI API error:', error.response?.data || error.message)
    return template.imageUrl
  }
}

