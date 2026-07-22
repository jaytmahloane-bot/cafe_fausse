import React, { useEffect, useState } from "react";
import Divider from "../components/Divider";
import "../styles/gallery.css";

const IMAGES = [
  {
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=80",
    alt: "Handmade pasta plated for service",
    caption: "Handmade pasta, plated nightly",
  },
  {
    src: "/images/gallery-ribeye-steak.webp",
    alt: "Ribeye steak with roasted vegetables",
    caption: "Ribeye Steak with garlic mashed potatoes",
  },
  {
    src: "/images/gallery-cafe-interior.webp",
    alt: "Interior ambiance of the dining room",
    caption: "The main dining room at dusk",
  },
  {
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80",
    alt: "Tiramisu dessert",
    caption: "Tiramisu, made in-house",
  },
  {
    src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    alt: "Wine glasses on a table",
    caption: "From our Italian-leaning cellar",
  },
  {
    src: "/images/gallery-special-event.webp",
    alt: "Private event setup at Café Fausse",
    caption: "Behind the scenes: a private event",
  },
];

const AWARDS = [
  { title: "Culinary Excellence Award", year: "2022" },
  { title: "Restaurant of the Year", year: "2023" },
  { title: "Best Fine Dining Experience", year: "Foodie Magazine, 2023" },
];

const REVIEWS = [
  { quote: "Exceptional ambiance and unforgettable flavors.", source: "Gourmet Review" },
  { quote: "A must-visit restaurant for food enthusiasts.", source: "The Daily Bite" },
];

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    function handleKey(e) {
      if (activeIndex === null) return;
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((i) => (i + 1) % IMAGES.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length);
      }
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [activeIndex]);

  return (
    <>
      <section className="page-hero page-hero--gallery">
        <div className="container">
          <span className="eyebrow" style={{ color: "var(--color-gold-soft)" }}>
            Gallery
          </span>
          <h1>Moments from the dining room.</h1>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gallery-grid">
            {IMAGES.map((img, i) => (
              <button
                className="gallery-grid__item"
                key={img.src}
                onClick={() => setActiveIndex(i)}
                aria-label={`View larger image: ${img.caption}`}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
                <span className="gallery-grid__caption">{img.caption}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="home__intro">
            <span className="eyebrow" style={{ color: "var(--color-gold)" }}>
              Recognition
            </span>
            <h2>Awards &amp; Reviews</h2>
          </div>
          <Divider />

          <div className="grid-3 gallery__awards">
            {AWARDS.map((a) => (
              <div className="gallery__award" key={a.title}>
                <h3>{a.title}</h3>
                <span>{a.year}</span>
              </div>
            ))}
          </div>

          <div className="grid-2 gallery__reviews">
            {REVIEWS.map((r) => (
              <blockquote className="gallery__review" key={r.source}>
                <p>&ldquo;{r.quote}&rdquo;</p>
                <cite>— {r.source}</cite>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {activeIndex !== null && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          onClick={() => setActiveIndex(null)}
        >
          <button
            className="lightbox__close"
            onClick={() => setActiveIndex(null)}
            aria-label="Close"
          >
            ×
          </button>
          <button
            className="lightbox__nav lightbox__nav--prev"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((i) => (i - 1 + IMAGES.length) % IMAGES.length);
            }}
          >
            ‹
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={IMAGES[activeIndex].src} alt={IMAGES[activeIndex].alt} />
            <figcaption>{IMAGES[activeIndex].caption}</figcaption>
          </figure>
          <button
            className="lightbox__nav lightbox__nav--next"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIndex((i) => (i + 1) % IMAGES.length);
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
