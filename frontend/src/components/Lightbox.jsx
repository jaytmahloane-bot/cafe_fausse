import { useEffect } from 'react'
import PlaceholderImage from './PlaceholderImage'
import './Lightbox.css'

function Lightbox({ image, onClose, onPrev, onNext }) {
  useEffect(() => {
    function handleKey(e) {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose, onPrev, onNext])

  if (!image) return null

  return (
    <div className="lightbox-backdrop" onClick={onClose}>
      <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
        <button className="lightbox-close" onClick={onClose} aria-label="Close">
          ×
        </button>
        <button className="lightbox-nav lightbox-prev" onClick={onPrev} aria-label="Previous image">
          ‹
        </button>
        <PlaceholderImage seed={image.seed} width={1200} height={900} alt={image.alt} />
        <button className="lightbox-nav lightbox-next" onClick={onNext} aria-label="Next image">
          ›
        </button>
        <p className="lightbox-caption">{image.alt}</p>
      </div>
    </div>
  )
}

export default Lightbox
