import { useState } from 'react'
import { Play } from 'lucide-react'

export default function VideoCard({ title, subtitle, videoUrl, posterUrl }) {
  const [isLoaded, setIsLoaded] = useState(false)

  return (
    <div className="card overflow-hidden">
      <div className="relative bg-black">
        {!isLoaded && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center">
              <Play size={22} className="text-primary" />
            </div>
          </div>
        )}

        <video
          controls
          preload="metadata"
          className={`w-full ${isLoaded ? 'opacity-100' : 'opacity-0'} transition-opacity duration-200`}
          onLoadedData={() => setIsLoaded(true)}
          poster={posterUrl}
        >
          <source src={videoUrl} />
          Your browser does not support the video tag.
        </video>
      </div>

      <div className="p-4 space-y-1">
        <h3 className="font-semibold">{title}</h3>
        {subtitle && <p className="text-slate-400 text-xs">{subtitle}</p>}
      </div>
    </div>
  )
}

