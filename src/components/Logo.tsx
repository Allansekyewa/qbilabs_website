type LogoProps = {
  onClick?: () => void;
  size?: number;
  inverted?: boolean;
};

const Q_ORANGE = '#FF6B00';

export function Logo({ onClick, size = 32, inverted = false }: LogoProps) {
  const box = inverted ? 'bg-white' : 'bg-navy';
  const word = inverted ? 'text-white' : 'text-ink';

  return (
    <button
      type="button"
      onClick={() => onClick?.()}
      className="flex items-center gap-2.5 group"
      aria-label="QbiLabs home"
    >
      <span
        className={`inline-flex items-center justify-center rounded-lg ${box}`}
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="5 7 28 30"
          width={size * 0.62}
          height={size * 0.62}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
          style={{ overflow: 'visible' }}
          aria-hidden
        >
          <path
            d="M 14.75 29.09 A 10.5 10.5 0 1 1 25.25 29.09"
            stroke={Q_ORANGE}
            strokeWidth="3.4"
            strokeLinecap="round"
            fill="none"
          />
          <line
            x1="22"
            y1="27"
            x2="30.5"
            y2="34.5"
            stroke={Q_ORANGE}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={`font-display font-semibold text-[1.05rem] tracking-tight ${word}`}>
        <span className="text-qorange">Q</span>biLabs
      </span>
    </button>
  );
}
