import { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { navItems, type Page } from '@/types';

export function Navbar({ current, onNavigate }: { current: Page; onNavigate: (p: Page) => void }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (p: Page) => {
    onNavigate(p);
    setOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled || open ? 'bg-paper/95 backdrop-blur-sm border-b border-rule' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-page mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
        <Logo onClick={go} />
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`px-3.5 py-2 text-[0.9rem] font-medium transition-colors ${
                current === item.id ? 'text-deep' : 'text-ink/70 hover:text-ink'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => go('contact')}
            className="ml-3 inline-flex items-center gap-1.5 bg-ink text-paper px-4 py-2 text-[0.9rem] font-medium hover:bg-deep transition-colors"
          >
            Get in touch
            <ArrowUpRight size={15} />
          </button>
        </div>
        <button
          className="md:hidden p-2 -mr-2"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden bg-paper border-b border-rule">
          <div className="px-5 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className={`text-left px-3 py-3 text-base font-medium border-b border-rule/60 ${
                  current === item.id ? 'text-deep' : 'text-ink/80'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => go('contact')}
              className="mt-3 inline-flex items-center justify-center gap-1.5 bg-ink text-paper px-4 py-3 font-medium"
            >
              Get in touch <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
