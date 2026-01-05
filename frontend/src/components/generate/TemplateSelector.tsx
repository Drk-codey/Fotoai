import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { catalogueApi } from '../../lib/api'
import LoadingSpinner from '../ui/LoadingSpinner'

interface Props {
  selectedTemplate: string | null
  onSelect: (templateId: string) => void
}

export default function TemplateSelector({ selectedTemplate, onSelect }: Props) {
  const [searchQuery, setSearchQuery] = useState('')

  const { data, isLoading } = useQuery({
    queryKey: ['catalogue', 'quick', searchQuery],
    queryFn: () => catalogueApi.getAll({ search: searchQuery || undefined, page: 1 }),
  })

  const templates = data?.data?.templates || []

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">Select Template</h2>
      
      <input
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Search templates..."
        className="input-field mb-4"
      />

      {isLoading ? (
        <LoadingSpinner />
      ) : (
        <div className="grid grid-cols-2 gap-3 max-h-96 overflow-y-auto">
          {templates.map((template: any) => (
            <button
              key={template._id}
              onClick={() => onSelect(template._id)}
              className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                selectedTemplate === template._id
                  ? 'border-primary-600 ring-2 ring-primary-300'
                  : 'border-gray-300 dark:border-gray-600 hover:border-primary-400'
              }`}
            >
              <img
                src={template.imageUrl}
                alt={template.category}
                className="w-full h-full object-cover"
              />
              {selectedTemplate === template._id && (
                <div className="absolute inset-0 bg-primary-600 bg-opacity-20 flex items-center justify-center">
                  <div className="bg-primary-600 text-white rounded-full p-2">
                    ✓
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

