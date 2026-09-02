export function Logo({ onClick, size = 32 }: { onClick?: () => void; size?: number }) {
  return (
    <button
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
      >
        {/* Broken arc — gap at bottom-right, 300° sweep */}
        <path
          d="M 14.75 29.09 A 10.5 10.5 0 1 1 25.25 29.09"
          stroke="#0A2540"
          strokeWidth="3.4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Tail — grows from inside the gap, shoots diagonally out */}
        <line
          x1="22"
          y1="27"
          x2="30.5"
          y2="34.5"
          stroke="#0A2540"
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      </svg>

      {/* Wordmark */}
      <span className="font-display font-semibold text-[1.15rem] tracking-tight text-ink group-hover:text-deep transition-colors">
        Qbi<span className="text-deep group-hover:text-ink transition-colors">Labs</span>
      </span>
    </button>
  );
}
