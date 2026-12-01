import { useState, useRef, useEffect, useMemo } from 'react';

/**
 * Rewrites Pexels/Unsplash URLs to request appropriately sized, compressed
 * assets (800px wide) so multi-megabyte raw images never stall main-thread decode.
 */
function optimizeImageUrl(url) {
  if (!url || typeof url !== 'string') return url;
  try {
    if (url.includes('images.unsplash.com')) {
      const u = new URL(url);
      u.searchParams.set('auto', 'format');
      u.searchParams.set('fit', 'crop');
      u.searchParams.set('w', '800');
      u.searchParams.set('q', '80');
      return u.toString();
    }
    if (url.includes('images.pexels.com')) {
      const u = new URL(url);
      u.searchParams.set('auto', 'compress');
      u.searchParams.set('cs', 'tinysrgb');
      u.searchParams.set('w', '800');
      u.searchParams.delete('dpr');
      u.searchParams.delete('h');
      if (u.pathname.endsWith('.png')) {
        u.searchParams.set('fm', 'jpg');
      }
      return u.toString();
    }
  } catch {
    return url;
  }
  return url;
}

/**
 * Optimized lazy loading image component:
 * - Preloads images 700px before entering the viewport so decode completes before scroll arrival
 * - Automatically downsizes Pexels/Unsplash URLs to fast 800px compressed assets
 * - Graceful error fallback
 */
export default function LazyImage({
  src,
  alt,
  className = '',
  placeholderClassName = '',
  wrapperClassName = 'w-full h-full',
  style,
  ...props
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);
  const imgRef = useRef(null);

  const optimizedSrc = useMemo(() => optimizeImageUrl(src), [src]);

  useEffect(() => {
    const el = imgRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '700px',
        threshold: 0.01,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={imgRef}
      className={`relative overflow-hidden ${wrapperClassName}`}
    >
      {!isLoaded && (
        <div
          className={`absolute inset-0 bg-[#19151F] pointer-events-none ${placeholderClassName}`}
        />
      )}

      {shouldLoad && !hasError && optimizedSrc && (
        <img
          src={optimizedSrc}
          alt={alt}
          className={`${className} transition-opacity duration-300 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          style={style}
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          loading="lazy"
          decoding="async"
          {...props}
        />
      )}
    </div>
  );
}
