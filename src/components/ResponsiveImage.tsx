import { useState } from 'react';
import { Stethoscope } from 'lucide-react';
import {
  mediaAssets,
  mediaDimensions,
  mediaWebpAssets,
  type MediaAssetKey,
} from '../data/media';

interface ResponsiveImageProps {
  imageKey: MediaAssetKey;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function ResponsiveImage({
  imageKey,
  alt,
  className = 'h-full w-full object-cover',
  priority = false,
}: ResponsiveImageProps) {
  const [failed, setFailed] = useState(false);
  const src = mediaAssets[imageKey];
  const webpSrc = mediaWebpAssets[imageKey];
  const dims = mediaDimensions[imageKey];

  if (failed || !src) {
    return (
      <div
        className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#EAF4FF] to-[#F6F8FB] text-[#0B2D5C]/60"
        aria-label={alt}
      >
        <Stethoscope className="h-8 w-8" strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <picture className="block h-full w-full">
      {webpSrc && <source type="image/webp" srcSet={webpSrc} />}
      <img
        src={src}
        alt={alt}
        width={dims.width}
        height={dims.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={className}
      />
    </picture>
  );
}
