import admin from 'firebase-admin'
import fs from 'fs/promises'
import path from 'path'
import axios from 'axios'

// Initialize Firebase Admin if available
let storageInitialized = false
try {
  if (admin.apps.length > 0 && admin.storage) {
    storageInitialized = true
  }
} catch (error) {
  console.warn('Firebase Storage not available, using local storage')
}

export const uploadToStorage = async (filePathOrUrl, folder = 'uploads') => {
  // If it's already a URL, return it
  if (typeof filePathOrUrl === 'string' && filePathOrUrl.startsWith('http')) {
    return filePathOrUrl
  }

  // If Firebase Storage is available, use it
  if (storageInitialized) {
    try {
      const bucket = admin.storage().bucket()
      const fileName = `${folder}/${Date.now()}-${path.basename(filePathOrUrl)}`
      
      await bucket.upload(filePathOrUrl, {
        destination: fileName,
        public: true,
      })

      const file = bucket.file(fileName)
      await file.makePublic()
      
      return `https://storage.googleapis.com/${bucket.name}/${fileName}`
    } catch (error) {
      console.error('Firebase Storage upload error:', error)
    }
  }

  // Fallback: return local file URL
  // In production, you should use a proper storage solution
  const fileName = path.basename(filePathOrUrl)
  return `/uploads/${folder}/${fileName}`
}

// For base64 images (from Stability AI)
export const uploadBase64ToStorage = async (base64Data, folder = 'generated') => {
  if (storageInitialized) {
    try {
      const buffer = Buffer.from(base64Data, 'base64')
      const bucket = admin.storage().bucket()
      const fileName = `${folder}/${Date.now()}.png`
      
      const file = bucket.file(fileName)
      await file.save(buffer, {
        contentType: 'image/png',
        public: true,
      })

      await file.makePublic()
      return `https://storage.googleapis.com/${bucket.name}/${fileName}`
    } catch (error) {
      console.error('Firebase Storage upload error:', error)
    }
  }

  // Fallback: save locally
  const uploadsDir = path.join(process.cwd(), 'uploads', folder)
  await fs.mkdir(uploadsDir, { recursive: true })
  const filePath = path.join(uploadsDir, `${Date.now()}.png`)
  await fs.writeFile(filePath, Buffer.from(base64Data, 'base64'))
  
  return `/uploads/${folder}/${path.basename(filePath)}`
}

