interface Template {
  _id: string
  imageUrl: string
  prompt: string
  category: string
  style: string
  resolution: string
}

interface Props {
  template: Template
}

export default function TemplateCard({ template }: Props) {
  return (
    <div className="card cursor-pointer hover:scale-105 transition-transform">
      <div className="aspect-square mb-4 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700">
        <img
          src={template.imageUrl}
          alt={template.category}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-primary-600">{template.category}</span>
          <span className="text-xs text-gray-500">{template.style}</span>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {template.prompt}
        </p>
      </div>
    </div>
  )
}

