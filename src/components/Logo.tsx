interface LogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function Logo({ variant = 'dark', className = '' }: LogoProps) {
  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="46"
        height="46"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <clipPath id={`warda-vessel-clip-${variant}`}>
            <path d="M13 13.5L16.5 32.5C18 40 21.8 44 26.8 45.7C27.1 45.8 27.1 46.2 26.8 46.3C22.4 47.9 19.3 51.4 18.2 55.2C17.9 56.3 18.7 57.3 20 57.6C23.8 58.6 27.8 59 32 59C36.2 59 40.2 58.6 44 57.6C45.3 57.3 46.1 56.3 45.8 55.2C44.7 51.4 41.6 47.9 37.2 46.3C36.9 46.2 36.9 45.8 37.2 45.7C42.2 44 46 40 47.5 32.5L51 13.5C51 10 42.5 8 32 8C21.5 8 13 10 13 13.5Z" />
          </clipPath>
          <linearGradient id={`warda-green-${variant}`} x1="13" y1="8" x2="51" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#095830" />
            <stop offset="35%" stopColor="#138A4E" />
            <stop offset="72%" stopColor="#0E6F3E" />
            <stop offset="100%" stopColor="#074425" />
          </linearGradient>
          <linearGradient id={`warda-white-${variant}`} x1="15" y1="30" x2="49" y2="30" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#E4E1D7" />
            <stop offset="35%" stopColor="#FFFFFF" />
            <stop offset="75%" stopColor="#F9F8F3" />
            <stop offset="100%" stopColor="#DAD6CB" />
          </linearGradient>
          <linearGradient id={`warda-red-${variant}`} x1="18" y1="45" x2="46" y2="45" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#991521" />
            <stop offset="36%" stopColor="#D32232" />
            <stop offset="72%" stopColor="#BA1C2A" />
            <stop offset="100%" stopColor="#7C101A" />
          </linearGradient>
          <linearGradient id={`warda-inner-${variant}`} x1="18" y1="11" x2="46" y2="11" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#05331C" />
            <stop offset="48%" stopColor="#15854D" />
            <stop offset="100%" stopColor="#074425" />
          </linearGradient>
        </defs>

        {/* Circular corporate medallion */}
        <circle
          cx="32"
          cy="32"
          r="30.5"
          fill={isLight ? 'rgba(247,245,238,0.09)' : '#FFFFFF'}
          stroke={isLight ? 'rgba(197,165,106,0.62)' : 'rgba(23,63,50,0.16)'}
          strokeWidth="1.25"
        />

        {/* Traditional vessel emblem scaled cleanly inside medallion */}
        <g transform="translate(4.16 2.8) scale(0.87)">
          <g clipPath={`url(#warda-vessel-clip-${variant})`}>
            {/* Upper Green Band */}
            <rect x="10" y="7" width="44" height="23.5" fill={`url(#warda-green-${variant})`} />
            {/* Curved White Middle Band */}
            <path
              d="M11 25C17 28 24.5 29.4 32 29.4C39.5 29.4 47 28 53 25L53 39.8C47 42.3 39.5 43.6 32 43.6C24.5 43.6 17 42.3 11 39.8Z"
              fill={`url(#warda-white-${variant})`}
            />
            {/* Lower Red Bowl & Flared Pedestal Base */}
            <path
              d="M11 37.8C17 40.9 24.5 42.4 32 42.4C39.5 42.4 47 40.9 53 37.8L53 60L11 60Z"
              fill={`url(#warda-red-${variant})`}
            />
            {/* Centered 5-pointed black star */}
            <polygon
              points="32,30.6 33.42,34.34 37.42,34.54 34.3,37.05 35.35,40.91 32,38.72 28.65,40.91 29.7,37.05 26.58,34.54 30.58,34.34"
              fill="#151817"
            />
            {/* Subtle gold trim lines */}
            <path
              d="M11 24.9C17 27.9 24.5 29.3 32 29.3C39.5 29.3 47 27.9 53 24.9"
              stroke="#C5A56A"
              strokeWidth="0.7"
              strokeOpacity="0.6"
            />
            <path
              d="M25.5 45.8C27.6 46.5 29.8 46.9 32 46.9C34.2 46.9 36.4 46.5 38.5 45.8"
              stroke="#C5A56A"
              strokeWidth="0.8"
              strokeOpacity="0.55"
            />
          </g>

          {/* Top outer rim with gold edge */}
          <ellipse
            cx="32"
            cy="13.5"
            rx="19"
            ry="5"
            fill="#148A4E"
            stroke="#DFC99A"
            strokeWidth="0.95"
          />
          {/* Inner hollow rim */}
          <ellipse
            cx="32"
            cy="13.2"
            rx="14.2"
            ry="3.2"
            fill={`url(#warda-inner-${variant})`}
          />
        </g>
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-serif text-[1.15rem] sm:text-[1.28rem] font-semibold tracking-[0.06em] uppercase ${
            isLight ? 'text-[#F7F5EE]' : 'text-[#173F32]'
          }`}
        >
          Warda Al Ard
        </span>
        <span
          className={`mt-1 text-[0.62rem] font-semibold tracking-[0.22em] uppercase ${
            isLight ? 'text-[#DFC99A]' : 'text-[#61966A]'
          }`}
        >
          Trading LLC
        </span>
      </span>
    </span>
  );
}
