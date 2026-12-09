import React from 'react';

interface LumenLogoProps {
  variant?: 'dark' | 'light';
  size?: 'md' | 'lg';
}

export const LumenLogo: React.FC<LumenLogoProps> = ({
  variant = 'dark',
  size = 'md',
}) => {
  const textColor = variant === 'light' ? 'text-[#FAF8F4]' : 'text-[#0E1A2B]';
  const strokeColor = variant === 'light' ? '#D4B06A' : '#B68D40';
  const innerFill = variant === 'light' ? '#FAF8F4' : '#0E1A2B';

  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 36 36"
        className={size === 'lg' ? 'w-8 h-8 shrink-0' : 'w-6 h-6 sm:w-7 sm:h-7 shrink-0'}
        aria-hidden="true"
      >
        {/* Royal Octagonal Crest Frame */}
        <polygon
          points="18,2 29,7 34,18 29,29 18,34 7,29 2,18 7,7"
          fill="none"
          stroke={strokeColor}
          strokeWidth="1.5"
        />
        <polygon
          points="18,5.5 26.5,9.5 30.5,18 26.5,26.5 18,30.5 9.5,26.5 5.5,18 9.5,9.5"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.75"
          opacity="0.7"
        />
        {/* Crown / Radiant Lumen Star */}
        <path
          d="M18 9 L20.2 15.8 L27 18 L20.2 20.2 L18 27 L15.8 20.2 L9 18 L15.8 15.8 Z"
          fill={strokeColor}
        />
        <circle cx="18" cy="18" r="2.2" fill={innerFill} />
      </svg>
      <span
        className={`font-display font-semibold tracking-[0.06em] uppercase ${
          size === 'lg' ? 'text-2xl' : 'text-lg sm:text-[1.4rem]'
        } ${textColor}`}
      >
        Lumen
      </span>
    </span>
  );
};
