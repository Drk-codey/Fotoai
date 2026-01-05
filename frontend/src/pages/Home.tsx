import { Link } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import { Sparkles, Upload, Image, Zap } from 'lucide-react'

export default function Home() {
  const { user } = useAuthStore()

  return (
    <div className="max-w-6xl mx-auto">
      {/* Hero Section */}
      <section className="text-center py-16">
        <div className="flex justify-center mb-6">
          <Sparkles className="w-20 h-20 text-primary-600" />
        </div>
        <h1 className="text-5xl font-bold mb-4 text-gray-900 dark:text-white">
          Transform Your Photos with AI
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
          Upload your photo and select from our curated catalogue of AI-generated templates.
          Create stunning personalized images in seconds.
        </p>
        {user ? (
          <Link to="/generate" className="btn-primary text-lg px-8 py-3 inline-block">
            Start Generating
          </Link>
        ) : (
          <div className="space-x-4">
            <Link to="/register" className="btn-primary text-lg px-8 py-3 inline-block">
              Get Started
            </Link>
            <Link to="/catalogue" className="btn-secondary text-lg px-8 py-3 inline-block">
              Browse Catalogue
            </Link>
          </div>
        )}
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-8 mt-16">
        <div className="card text-center">
          <div className="flex justify-center mb-4">
            <Upload className="w-12 h-12 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Easy Upload</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Simply upload your photo. Our AI automatically detects faces and prepares your image.
          </p>
        </div>

        <div className="card text-center">
          <div className="flex justify-center mb-4">
            <Image className="w-12 h-12 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Curated Templates</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Choose from 100+ pre-generated templates across various categories and styles.
          </p>
        </div>

        <div className="card text-center">
          <div className="flex justify-center mb-4">
            <Zap className="w-12 h-12 text-primary-600" />
          </div>
          <h3 className="text-xl font-semibold mb-2">Instant Results</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Get your personalized image in seconds. No prompt engineering required.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="mt-16">
        <h2 className="text-3xl font-bold text-center mb-8">How It Works</h2>
        <div className="grid md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              1
            </div>
            <h4 className="font-semibold mb-2">Upload Photo</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Upload a clear photo of yourself
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              2
            </div>
            <h4 className="font-semibold mb-2">Select Template</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Browse and choose a template
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              3
            </div>
            <h4 className="font-semibold mb-2">AI Processing</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Our AI merges your face seamlessly
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
              4
            </div>
            <h4 className="font-semibold mb-2">Download & Share</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Get your personalized image
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

