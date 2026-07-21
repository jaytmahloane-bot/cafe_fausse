function PlaceholderImage({ seed, width = 800, height = 600, alt, className, onClick }) {
  const src = `https://picsum.photos/seed/${encodeURIComponent(seed)}/${width}/${height}`
  return (
    <img
      src={src}
      alt={alt}
      className={className}
      loading="lazy"
      onClick={onClick}
    />
  )
}

export default PlaceholderImage
