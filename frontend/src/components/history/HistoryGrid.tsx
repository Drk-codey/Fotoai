import { useState } from 'react'
import { Download, Trash2 } from 'lucide-react'
import { generationApi } from '../../lib/api'
import { useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'

interface Generation {
  _id: string
  imageUrl: string
  templateId: string
  createdAt: string
}

interface Props {
  generations: Generation[]
}

export default function HistoryGrid({ generations }: Props) {
  const queryClient = useQueryClient()

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this generation?')) return

    try {
      await generationApi.delete(id)
      queryClient.invalidateQueries({ queryKey: ['generations'] })
      toast.success('Generation deleted')
    } catch (error: any) {
      toast.error(error.response?.data?.message || 'Failed to delete')
    }
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {generations.map((generation) => (
        <div key={generation._id} className="card group relative">
          <div className="aspect-square mb-4 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700">
            <img
              src={generation.imageUrl}
              alt="Generated"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-500">
              {new Date(generation.createdAt).toLocaleDateString()}
            </span>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <a
                href={generation.imageUrl}
                download
                className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                aria-label="Download"
              >
                <Download className="w-4 h-4" />
              </a>
              <button
                onClick={() => handleDelete(generation._id)}
                className="p-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                aria-label="Delete"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}

