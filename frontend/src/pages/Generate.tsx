import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import UploadForm from '../components/generate/UploadForm'
import TemplateSelector from '../components/generate/TemplateSelector'
import GenerationPreview from '../components/generate/GenerationPreview'
import { generationApi } from '../lib/api'
import toast from 'react-hot-toast'

export default function Generate() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [uploadedImage, setUploadedImage] = useState<File | null>(null)
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)

  if (!user) {
    navigate('/login')
    return null
  }

  const handleGenerate = async () => {
    if (!uploadedImage || !selectedTemplate) {
      toast.error('Please upload an image and select a template')
      return
    }

    setIsGenerating(true)
    try {
      const formData = new FormData()
      formData.append('image', uploadedImage)
      formData.append('templateId', selectedTemplate)

      const response = await generationApi.generate(formData)
      setGeneratedImage(response.data.imageUrl)
      toast.success('Image generated successfully!')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to generate image')
    } finally {
      setIsGenerating(false)
    }
  }

  const handleReset = () => {
    setUploadedImage(null)
    setSelectedTemplate(null)
    setGeneratedImage(null)
  }

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">Generate Your Image</h1>

      {!generatedImage ? (
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <UploadForm
              onUpload={setUploadedImage}
              uploadedImage={uploadedImage}
            />
            <TemplateSelector
              selectedTemplate={selectedTemplate}
              onSelect={setSelectedTemplate}
            />
            <button
              onClick={handleGenerate}
              disabled={!uploadedImage || !selectedTemplate || isGenerating}
              className="btn-primary w-full text-lg py-3"
            >
              {isGenerating ? 'Generating...' : 'Generate Image'}
            </button>
          </div>
          <div>
            <GenerationPreview
              uploadedImage={uploadedImage}
              selectedTemplate={selectedTemplate}
              isGenerating={isGenerating}
            />
          </div>
        </div>
      ) : (
        <div className="text-center space-y-6">
          <div className="card max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Your Generated Image</h2>
            <img
              src={generatedImage}
              alt="Generated"
              className="w-full rounded-lg mb-4"
            />
            <div className="flex gap-4 justify-center">
              <a
                href={generatedImage}
                download
                className="btn-primary"
              >
                Download
              </a>
              <button onClick={handleReset} className="btn-secondary">
                Generate Another
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

