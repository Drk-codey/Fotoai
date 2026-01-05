import { Link } from 'react-router-dom'
import TemplateCard from './TemplateCard'

interface Template {
  _id: string
  imageUrl: string
  prompt: string
  category: string
  style: string
  resolution: string
}

interface Props {
  templates: Template[]
  totalPages: number
  currentPage: number
  onPageChange: (page: number) => void
}

export default function CatalogueGrid({ templates, totalPages, currentPage, onPageChange }: Props) {
  return (
    <div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
        {templates.map((template) => (
          <Link key={template._id} to={`/catalogue/${template._id}`}>
            <TemplateCard template={template} />
          </Link>
        ))}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center gap-2">
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="btn-secondary disabled:opacity-50"
          >
            Previous
          </button>
          <span className="px-4 py-2">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="btn-secondary disabled:opacity-50"
          >
            Next
          </button>
        </div>
      )}
    </div>
  )
}

