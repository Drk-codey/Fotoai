import { useQuery } from '@tanstack/react-query'
import { useAuthStore } from '../store/authStore'
import { generationApi } from '../lib/api'
import LoadingSpinner from '../components/ui/LoadingSpinner'
import HistoryGrid from '../components/history/HistoryGrid'
import { useNavigate } from 'react-router-dom'
import { useEffect } from 'react'

export default function History() {
  const { user } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (!user) {
      navigate('/login')
    }
  }, [user, navigate])

  const { data, isLoading, error } = useQuery({
    queryKey: ['generations'],
    queryFn: () => generationApi.getHistory(),
    enabled: !!user,
  })

  if (!user) return null

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">Generation History</h1>

      {isLoading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-600 dark:text-red-400">
            Error loading history. Please try again.
          </p>
        </div>
      ) : data?.data?.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400">
            No generations yet. Start creating!
          </p>
        </div>
      ) : (
        <HistoryGrid generations={data?.data || []} />
      )}
    </div>
  )
}

