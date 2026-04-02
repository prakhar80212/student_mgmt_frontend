import { useState } from 'react'
import { scraperAPI } from '../api'
import { Link2, Camera, Loader2, AlertCircle, ZoomIn, ZoomOut, Download } from 'lucide-react'

export default function ScraperPage() {
  const [url,     setUrl]     = useState('')
  const [image,   setImage]   = useState(null)
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState(null)
  const [zoom,    setZoom]    = useState(75)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    setImage(null)
    setLoading(true)
    try {
      const { data } = await scraperAPI.screenshot(url)
      setImage(data.image)
    } catch (err) {
      setError(err?.response?.data?.detail || 'Failed to capture screenshot.')
    } finally {
      setLoading(false)
    }
  }

  const handleDownload = () => {
    const a = document.createElement('a')
    a.href = `data:image/png;base64,${image}`
    a.download = `screenshot-${Date.now()}.png`
    a.click()
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="font-display font-bold text-surface-900 text-2xl">URL Screenshot</h1>
        <p className="text-surface-500 text-sm mt-1">Enter any URL to capture a full-page screenshot.</p>
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="card p-5 flex gap-3">
        <div className="relative flex-1">
          <Link2 className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-400" />
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            required
            placeholder="https://www.justdial.com/..."
            className="input-field pl-10"
          />
        </div>
        <button type="submit" disabled={loading} className="btn-primary">
          {loading
            ? <Loader2 className="w-4 h-4 animate-spin" />
            : <Camera className="w-4 h-4" />}
          {loading ? 'Capturing…' : 'Capture'}
        </button>
      </form>

      {/* Error */}
      {error && (
        <div className="flex items-start gap-3 p-4 rounded-xl border border-red-200 bg-red-50">
          <AlertCircle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      {/* Loading skeleton */}
      {loading && (
        <div className="card p-6 flex flex-col items-center gap-4">
          <Loader2 className="w-8 h-8 text-brand-500 animate-spin" />
          <p className="text-sm text-surface-500">Launching browser & capturing page…</p>
          <p className="text-xs text-surface-400">This may take up to 30 seconds.</p>
        </div>
      )}

      {/* Screenshot result */}
      {image && (
        <div className="card overflow-hidden">
          {/* Toolbar */}
          <div className="flex items-center justify-between px-5 py-3 border-b border-surface-200 bg-surface-50">
            <p className="text-sm font-medium text-surface-700 truncate max-w-md">{url}</p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setZoom(z => Math.max(25, z - 25))}
                className="p-1.5 rounded-lg hover:bg-surface-200 transition-colors"
              >
                <ZoomOut className="w-4 h-4 text-surface-600" />
              </button>
              <span className="text-xs text-surface-500 w-10 text-center">{zoom}%</span>
              <button
                onClick={() => setZoom(z => Math.min(150, z + 25))}
                className="p-1.5 rounded-lg hover:bg-surface-200 transition-colors"
              >
                <ZoomIn className="w-4 h-4 text-surface-600" />
              </button>
              <button onClick={handleDownload} className="btn-secondary py-1.5 px-3 text-xs">
                <Download className="w-3.5 h-3.5" />
                Download
              </button>
            </div>
          </div>

          {/* Image */}
          <div className="overflow-auto bg-surface-100 max-h-[70vh] p-4">
            <img
              src={`data:image/png;base64,${image}`}
              alt="Page screenshot"
              style={{ width: `${zoom}%`, display: 'block', margin: '0 auto' }}
              className="rounded shadow-card-md"
            />
          </div>
        </div>
      )}
    </div>
  )
}
