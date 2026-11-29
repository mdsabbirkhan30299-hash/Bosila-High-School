import { useState } from 'react';

interface SafeImageProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackIcon?: string;
  fallbackLabel?: string;
  fallbackClassName?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackIcon = 'person',
  fallbackLabel,
  fallbackClassName = 'text-light-primary',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-sky-tint via-crisp-white to-sky-accent/30 select-none"
      >
        {fallbackLabel ? (
          <span className={`font-headline font-bold text-title-lg ${fallbackClassName}`}>
            {fallbackLabel}
          </span>
        ) : (
          <span
            className={`material-symbols-outlined text-headline-lg ${fallbackClassName}`}
            aria-hidden="true"
          >
            {fallbackIcon}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
