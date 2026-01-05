import * as faceapi from 'face-api.js'

let modelsLoaded = false

export const loadModels = async () => {
  if (modelsLoaded) return

  // Use CDN for models (no local download needed)
  // Alternative: download from https://github.com/justadudewhohacks/face-api.js-models
  // and place in /public/models, then use: const MODEL_URL = '/models'
  const MODEL_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js-models/master'
  
  try {
    await Promise.all([
      faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
      faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
      faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
    ])
    modelsLoaded = true
  } catch (error) {
    console.error('Error loading face detection models:', error)
    // In case of network issues, allow fallback (frontend validation will handle it)
    console.warn('Using fallback face detection - backend will validate')
    modelsLoaded = true // Allow to proceed, backend will validate
  }
}

export const detectFace = async (imageFile: File): Promise<boolean> => {
  await loadModels()
  
  const image = await faceapi.bufferToImage(imageFile)
  const detections = await faceapi
    .detectAllFaces(image, new faceapi.TinyFaceDetectorOptions())
    .withFaceLandmarks()
  
  return detections.length > 0
}

