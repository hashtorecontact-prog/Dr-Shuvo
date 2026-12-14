import { useEffect, useRef, useState } from 'react';

interface FacebookVideoEmbedProps {
  embedUrl: string;
  width: number;
  height: number;
  title: string;
  className?: string;
}

/**
 * Scales Facebook's fixed-pixel video plugin iframe smoothly to fit any responsive container
 * without cropping player controls or causing horizontal overflow on mobile screens.
 */
export function FacebookVideoEmbed({
  embedUrl,
  width,
  height,
  title,
  className = '',
}: FacebookVideoEmbedProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateScale = () => {
      const containerWidth = el.clientWidth;
      if (containerWidth > 0) {
        setScale(containerWidth / width);
      }
    };

    updateScale();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateScale);
      observer.observe(el);
      return () => observer.disconnect();
    }

    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, [width]);

  return (
    <div
      ref={containerRef}
      style={{ aspectRatio: `${width} / ${height}` }}
      className={`relative w-full max-w-full overflow-hidden bg-[#071E3E] ${className}`}
    >
      <iframe
        src={embedUrl}
        title={title}
        width={width}
        height={height}
        loading="lazy"
        scrolling="no"
        frameBorder="0"
        allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
        allowFullScreen
        style={{
          width: `${width}px`,
          height: `${height}px`,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          border: 'none',
          overflow: 'hidden',
        }}
        className="absolute left-0 top-0 block"
      />
    </div>
  );
}
