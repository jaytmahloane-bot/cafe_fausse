import { useState } from 'react'
import PlaceholderImage from '../components/PlaceholderImage'
import Lightbox from '../components/Lightbox'
import { galleryImages, awards, reviews } from '../data/awardsAndReviews'
import './Gallery.css'

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null)

  const activeImage = activeIndex === null ? null : galleryImages[activeIndex]

  function next() {
    setActiveIndex((i) => (i + 1) % galleryImages.length)
  }

  function prev() {
    setActiveIndex((i) => (i - 1 + galleryImages.length) % galleryImages.length)
  }

  return (
    <div className="container section gallery-page">
      <div className="section-title">
        <span className="eyebrow">Take a Look</span>
        <h1>Gallery</h1>
        <p>Our ambiance, our dishes, and the moments in between.</p>
      </div>

      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <button
            key={image.id}
            className="gallery-item"
            onClick={() => setActiveIndex(index)}
            aria-label={`View ${image.alt}`}
          >
            <PlaceholderImage seed={image.seed} width={600} height={600} alt={image.alt} />
            <span className="gallery-item-category">{image.category}</span>
          </button>
        ))}
      </div>

      <Lightbox image={activeImage} onClose={() => setActiveIndex(null)} onPrev={prev} onNext={next} />

      <div className="section-title gallery-recognition-title">
        <span className="eyebrow">Recognition</span>
        <h2>Awards &amp; Reviews</h2>
      </div>

      <div className="awards-grid">
        <ul className="awards-list">
          {awards.map((award) => (
            <li key={award.title}>
              <strong>{award.title}</strong> — {award.source ? `${award.source}, ` : ''}
              {award.year}
            </li>
          ))}
        </ul>
        <div className="reviews-list">
          {reviews.map((review) => (
            <blockquote key={review.quote}>
              “{review.quote}”
              <cite>— {review.source}</cite>
            </blockquote>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Gallery
