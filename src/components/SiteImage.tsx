import { useState } from 'react';
import { Snowflake } from 'lucide-react';

interface SiteImageProps {
  src: string;
  alt: string;
  className?: string;
  lazy?: boolean;
  priority?: boolean;
  fallbackTitle?: string;
}

export function SiteImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  lazy = true,
  priority = false,
  fallbackTitle = 'Iceland Refrigeration',
}: SiteImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#092B59] via-[#0755C9] to-[#2583E8] text-white p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Snowflake className="w-10 h-10 mb-3 text-[#EAF4FF]" aria-hidden="true" />
        <p className="font-display text-sm font-medium tracking-tight text-white/95">
          {fallbackTitle}
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : lazy ? 'lazy' : undefined}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
