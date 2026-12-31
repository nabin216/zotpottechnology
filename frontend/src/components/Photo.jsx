// Photos live in src/assets/photos as <name>-1200.webp and <name>-640.webp.
// They are stock photos (Unsplash licence, free for commercial use), so never
// caption them as our clients or our team.
const files = import.meta.glob('../assets/photos/*.webp', { eager: true, query: '?url', import: 'default' })
const url = (name, width) => files[`../assets/photos/${name}-${width}.webp`]

function Photo({ name, alt, sizes = '(max-width: 900px) 100vw, 600px', eager = false, className = '' }) {
  return (
    <img
      className={`photo ${className}`}
      src={url(name, 1200)}
      srcSet={`${url(name, 640)} 640w, ${url(name, 1200)} 1200w`}
      sizes={sizes}
      width="1200"
      height="800"
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
    />
  )
}

export default Photo
