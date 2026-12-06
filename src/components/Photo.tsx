import { useState } from 'react'

type PhotoProps = {
  src: string
  alt: string
  className?: string
  eager?: boolean
}

// Bild mit warmem Platzhalter, falls es (noch) nicht geladen ist.
export function Photo({ src, alt, className = '', eager = false }: PhotoProps) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  return (
    <div className={`photo ${loaded ? 'is-loaded' : ''} ${className}`}>
      {!failed && (
        <img
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </div>
  )
}
