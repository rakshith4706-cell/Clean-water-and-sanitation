import { useState } from 'react';
import { Droplets } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  imgClassName?: string;
}

export function MediaFrame({
  src,
  alt,
  fallbackTitle,
  className = '',
  imgClassName = 'w-full h-full object-cover',
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#E0F2FE] via-[#BAE6FD] to-[#7DD3FC] text-[#0C4A6E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Droplets className="w-10 h-10 mb-3 text-[#0284C7]" strokeWidth={1.75} />
        <p className="font-display font-semibold text-base text-[#082F49]">{fallbackTitle}</p>
        <p className="text-xs text-[#0369A1] mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#E0F2FE] ${className}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setHasError(true)}
        className={imgClassName}
      />
    </div>
  );
}
