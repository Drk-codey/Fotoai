import { useQuery } from '@tanstack/react-query'
import { catalogueApi } from '../../lib/api'
import LoadingSpinner from '../ui/LoadingSpinner'

interface Props {
  uploadedImage: File | null
  selectedTemplate: string | null
  isGenerating: boolean
}

export default function GenerationPreview({ uploadedImage, selectedTemplate, isGenerating }: Props) {
  const { data: templateData } = useQuery({
    queryKey: ['template', selectedTemplate],
    queryFn: () => catalogueApi.getById(selectedTemplate!),
    enabled: !!selectedTemplate,
  })

  const template = templateData?.data

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Preview</h2>
      
      {isGenerating ? (
        <div className="space-y-4">
          <LoadingSpinner />
          <p className="text-center text-gray-600 dark:text-gray-400">
            Generating your image... This may take a few moments.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {uploadedImage && (
            <div>
              <h3 className="text-sm font-medium mb-2">Your Photo</h3>
              <img
                src={URL.createObjectURL(uploadedImage)}
                alt="Uploaded"
                className="w-full rounded-lg"
              />
            </div>
          )}
          
          {template && (
            <div>
              <h3 className="text-sm font-medium mb-2">Selected Template</h3>
              <img
                src={template.imageUrl}
                alt={template.category}
                className="w-full rounded-lg"
              />
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-2">
                {template.prompt}
              </p>
            </div>
          )}

          {!uploadedImage && !template && (
            <p className="text-center text-gray-500 py-8">
              Upload a photo and select a template to see preview
            </p>
          )}
        </div>
      )}
    </div>
  )
}

