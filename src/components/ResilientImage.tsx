import { useState } from 'react';
import { HeartHandshake } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Just Believe Foundation',
  loading = 'eager',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#066B06] via-[#045604] to-[#033A03] text-white p-6 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-full bg-[#E5FF00]/20 flex items-center justify-center mb-3">
          <HeartHandshake className="w-6 h-6 text-[#E5FF00]" aria-hidden="true" />
        </div>
        <p className="font-display font-semibold text-sm tracking-tight">{fallbackTitle}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
