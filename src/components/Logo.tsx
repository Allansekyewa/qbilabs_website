type LogoProps = {
  onClick?: () => void;
  size?: number;
  inverted?: boolean;
};

export function Logo({ onClick, size = 32, inverted = false }: LogoProps) {
  const stroke = inverted ? '#F7F8FA' : '#0A2540';
  const word = inverted ? 'text-paper' : 'text-ink';
  const accent = inverted ? 'text-paper/70' : 'text-deep';

  return (
    <button
      type="button"
      onClick={() => onClick?.()}
      className="flex items-center gap-2.5 group"
      aria-label="QbiLabs home"
    >
      <svg
        viewBox="5 7 28 30"
        width={size}
        height={size}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        style={{ overflow: 'visible' }}
        aria-hidden
      >
        <path
          d="M 14.75 29.09 A 10.5 10.5 0 1 1 25.25 29.09"
          stroke={stroke}
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />
        <line
          x1="22"
          y1="27"
          x2="30.5"
          y2="34.5"
          stroke={stroke}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </svg>
      <span className={`font-display font-semibold text-[1.1rem] tracking-tight ${word}`}>
        Qbi<span className={accent}>Labs</span>
      </span>
    </button>
  );
}
