import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
      <p className="font-mono text-8xl font-bold text-surface-200">404</p>
      <h1 className="font-display font-bold text-surface-900 text-2xl">Page not found</h1>
      <p className="text-surface-500 text-sm max-w-xs">
        The page you're looking for doesn't exist or you don't have permission to view it.
      </p>
      <Link to="/dashboard" className="btn-primary mt-2">
        <Home className="w-4 h-4" /> Go to Dashboard
      </Link>
    </div>
  )
}
