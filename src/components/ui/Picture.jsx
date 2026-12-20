/*
 * Image wrapper. Explicit width/height are required so space is reserved and nothing shifts (FR-042, SC-007).
 * `image.src` is a local import (FR-045): a URL string, or a vite-imagetools `picture` object
 * ({ sources: { avif, webp }, img: { src, w, h } }) for responsive AVIF/WebP (research R5).
 */

/**
 * @param {{ image: import('../../data/types.js').Image, sizes?: string, className?: string }} props
 */
export default function Picture({ image, sizes, className = '' }) {
  const { src, alt, width, height, priority } = image;
  if (!width || !height) throw new Error(`Picture "${alt}" needs explicit width and height (FR-042)`);
  const eager = priority === 'high';
  const imgProps = {
    width,
    height,
    className,
    loading: eager ? 'eager' : 'lazy',
    decoding: eager ? 'sync' : 'async',
    ...(eager ? { fetchPriority: 'high' } : {}),
    ...(alt === '' ? { 'aria-hidden': true } : {}),
  };

  if (src && typeof src === 'object' && src.sources) {
    return (
      <picture>
        {Object.entries(src.sources).map(([format, srcset]) => (
          <source key={format} type={`image/${format}`} srcSet={srcset} sizes={sizes} />
        ))}
        <img src={src.img.src} alt={alt} {...imgProps} />
      </picture>
    );
  }
  return <img src={src} alt={alt} {...imgProps} />;
}
