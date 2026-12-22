import { useState } from 'react';
import { IMAGES, SITE } from '../data/siteData';

interface BrandMarkProps {
  inverted?: boolean;
  className?: string;
}

export function BrandMark({ inverted = false, className = 'w-9 h-9' }: BrandMarkProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect width="36" height="36" rx="9" fill={inverted ? '#2583E8' : '#0755C9'} />
        <path
          d="M18 7.5V28.5M7.5 18H28.5M11.2 11.2L24.8 24.8M24.8 11.2L11.2 24.8"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <img
      src={IMAGES.logo}
      alt={`${SITE.name} logo`}
      width={44}
      height={44}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} rounded-lg object-cover shrink-0 ${
        inverted ? 'border border-white/25 bg-white' : 'border border-[#D8E6F7] bg-[#EAF4FF]'
      }`}
    />
  );
}
