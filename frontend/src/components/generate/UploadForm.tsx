import { useState, useRef } from 'react'
import { Upload, X, CheckCircle } from 'lucide-react'
import { detectFace } from '../../lib/faceDetection'
import toast from 'react-hot-toast'

interface Props {
  onUpload: (file: File | null) => void
  uploadedImage: File | null
}

export default function UploadForm({ onUpload, uploadedImage }: Props) {
  const [isDetecting, setIsDetecting] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast.error('Please upload an image file')
      return
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB')
      return
    }

    setIsDetecting(true)
    try {
      const hasFace = await detectFace(file)
      if (hasFace) {
        onUpload(file)
        toast.success('Face detected! Image ready for generation.')
      } else {
        toast.error('No face detected. Please upload a photo with a clear face.')
      }
    } catch (error) {
      console.error('Face detection error:', error)
      toast.error('Face detection failed. Please try again.')
    } finally {
      setIsDetecting(false)
    }
  }

  const handleRemove = () => {
    onUpload(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Upload Your Photo</h2>
      
      {!uploadedImage ? (
        <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-8 text-center">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/jpeg,image/png,image/jpg"
            onChange={handleFileSelect}
            className="hidden"
            id="upload-input"
            disabled={isDetecting}
          />
          <label
            htmlFor="upload-input"
            className="cursor-pointer flex flex-col items-center"
          >
            <Upload className="w-12 h-12 text-gray-400 mb-4" />
            <p className="text-gray-600 dark:text-gray-400 mb-2">
              {isDetecting ? 'Detecting face...' : 'Click to upload or drag and drop'}
            </p>
            <p className="text-sm text-gray-500">
              JPG, PNG (max 10MB)
            </p>
          </label>
        </div>
      ) : (
        <div className="relative">
          <img
            src={URL.createObjectURL(uploadedImage)}
            alt="Uploaded"
            className="w-full rounded-lg"
          />
          <div className="absolute top-2 right-2 flex gap-2">
            <div className="bg-green-500 text-white p-2 rounded-full">
              <CheckCircle className="w-5 h-5" />
            </div>
            <button
              onClick={handleRemove}
              className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

