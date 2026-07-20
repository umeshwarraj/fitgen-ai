import { useState } from 'react'
import { Play, Film } from 'lucide-react'

// Extract YouTube video ID from various URL formats
function getYouTubeId(url) {
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([^&?/\s]{11})/)
  return match ? match[1] : null
}

export default function YouTubeEmbed({ videoId, title }) {
  const [playing, setPlaying] = useState(false)
  const thumbUrl = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`

  return (
    <div className="rounded-xl overflow-hidden bg-black relative" style={{ aspectRatio: '16/9' }}>
      {!playing ? (
        <button
          onClick={() => setPlaying(true)}
          className="w-full h-full relative group block"
          aria-label={`Play ${title}`}
        >
          <img
            src={thumbUrl}
            alt={title}
            className="w-full h-full object-cover"
            onError={e => { e.target.style.display = 'none' }}
          />
          {/* Dark overlay */}
          <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors" />
          {/* Play button */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-14 h-14 rounded-full bg-red-600 group-hover:bg-red-500 flex items-center justify-center shadow-xl transition-all group-hover:scale-110">
              <Play size={24} className="text-white ml-1" fill="white" />
            </div>
          </div>
          {/* YouTube badge */}
          <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-black/70 rounded px-2 py-1">
            <Film size={12} className="text-red-400" />
            <span className="text-xs text-white">YouTube</span>
          </div>
        </button>
      ) : (
        <iframe
          className="w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      )}
    </div>
  )
}
