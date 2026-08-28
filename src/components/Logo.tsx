import { type Page } from '@/types';

export function Logo({ onClick, size = 28 }: { onClick?: (p: Page) => void; size?: number }) {
  const h = size;
  return (
    <button
      onClick={() => onClick?.('home')}
      className="flex items-center gap-2.5 group"
      aria-label="QbiLabs home"
    >
      <span className="relative inline-flex" style={{ width: h, height: h }}>
        <svg viewBox="0 0 32 32" width={h} height={h} className="block">
          <rect width="32" height="32" rx="2" className="fill-deep transition-colors" />
          <rect x="9" y="8" width="14" height="3" className="fill-paper" />
          <rect x="9" y="14.5" width="9" height="3" className="fill-paper" />
          <circle cx="20.5" cy="20" r="3.5" className="fill-paper" />
        </svg>
      </span>
      <span className="font-display font-semibold text-[1.15rem] tracking-tight text-ink group-hover:text-deep transition-colors">
        Qbi<span className="text-deep">Labs</span>
      </span>
    </button>
  );
}
