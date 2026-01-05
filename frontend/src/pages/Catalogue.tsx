import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { catalogueApi } from '../lib/api'
import CatalogueGrid from '../components/catalogue/CatalogueGrid'
import CategoryFilter from '../components/catalogue/CategoryFilter'
import SearchBar from '../components/catalogue/SearchBar'
import LoadingSpinner from '../components/ui/LoadingSpinner'

const CATEGORIES = [
  'All',
  'Professional Portraits',
  'Fantasy Avatars',
  'Travel Scenes',
  'Fitness Poses',
  'Artistic Styles',
  'Casual Portraits',
]

export default function Catalogue() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [page, setPage] = useState(1)

  const { data, isLoading, error } = useQuery({
    queryKey: ['catalogue', selectedCategory, searchQuery, page],
    queryFn: () =>
      catalogueApi.getAll({
        category: selectedCategory === 'All' ? undefined : selectedCategory,
        search: searchQuery || undefined,
        page,
      }),
  })

  return (
    <div className="max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center">Image Catalogue</h1>
      
      <div className="mb-6">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
      </div>

      <CategoryFilter
        categories={CATEGORIES}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />

      {isLoading ? (
        <LoadingSpinner />
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-600 dark:text-red-400">
            Error loading catalogue. Please try again.
          </p>
        </div>
      ) : (
        <CatalogueGrid
          templates={data?.data?.templates || []}
          totalPages={data?.data?.totalPages || 1}
          currentPage={page}
          onPageChange={setPage}
        />
      )}
    </div>
  )
}

