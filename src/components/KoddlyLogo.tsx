import { useId } from 'react';

export function KoddlyLogo({ size = 24 }: { size?: number }) {
  const maskId = `koddly-mask-${useId().replace(/:/g, '')}`;

  return (
    <svg
      viewBox="0 0 512 512"
      width={size}
      height={size}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Koddly"
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse">
          <g transform="translate(106,106) scale(3) rotate(-6 50 50)">
            <line x1="30" y1="16" x2="30" y2="84" stroke="#fff" strokeWidth="17" strokeLinecap="round" />
            <line x1="30" y1="50" x2="80" y2="16" stroke="#fff" strokeWidth="17" strokeLinecap="round" />
            <line x1="30" y1="50" x2="80" y2="84" stroke="#fff" strokeWidth="17" strokeLinecap="round" />
            <circle cx="30" cy="50" r="9" fill="#000" />
          </g>
        </mask>
      </defs>
      <rect width="512" height="512" fill="#FF6A1A" mask={`url(#${maskId})`} />
    </svg>
  );
}
