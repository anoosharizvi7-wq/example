import { useState } from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  fallbackTitle?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  objectPosition = 'center center',
  fallbackTitle,
  priority = false,
}: EditorialImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EDE4] via-[#EBE3D7] to-[#E3D8C9] text-[#6E665F] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <svg
          width="36"
          height="36"
          viewBox="0 0 36 36"
          fill="none"
          aria-hidden="true"
          className="mb-3 text-[#9E7B56]"
        >
          <path
            d="M18 6C19.6 9.2 21 11 21 13C21 14.6569 19.6569 16 18 16C16.3431 16 15 14.6569 15 13C15 11 16.4 9.2 18 6Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <rect
            x="11"
            y="18"
            width="14"
            height="13"
            rx="1"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
        <span className="font-serif text-lg text-[#1E1B18]">{fallbackTitle || 'Example Atelier'}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      style={{ objectPosition }}
      className={className}
    />
  );
}
