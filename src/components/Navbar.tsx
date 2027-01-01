import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { navItems } from '@/types';
import { scrollTo } from '@/lib/scroll';

const sectionIds = ['home', ...navItems.map((item) => item.id), 'contact'];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observers = sectionIds.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: '-35% 0px -50% 0px', threshold: 0.01 }
      );
      observer.observe(el);
      return observer;
    });
    return () => observers.forEach((observer) => observer?.disconnect());
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (id: string) => {
    scrollTo(id);
    setOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-navy">
      <nav className="max-w-page mx-auto px-5 sm:px-8 h-[4.5rem] flex items-center justify-between">
        <Logo onClick={() => go('home')} size={32} inverted />
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`px-3.5 py-2 text-[0.9rem] font-medium transition-colors ${
                active === item.id ? 'text-white' : 'text-white/70 hover:text-white'
              }`}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => go('contact')}
            className="hidden md:inline-flex items-center rounded-full bg-white text-navy px-4 py-2 text-[0.875rem] font-semibold hover:bg-navy-50 transition-colors"
          >
            Talk to us
          </button>
          <button
            className="md:hidden p-2 -mr-2 text-white"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>
      {open && (
        <div className="md:hidden bg-navy border-t border-white/10">
          <div className="px-5 py-3 flex flex-col">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className="text-left px-1 py-3.5 text-[0.95rem] font-medium text-white/80 border-b border-white/10"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => go('contact')}
              className="mt-3 mb-2 inline-flex items-center justify-center rounded-full bg-white text-navy px-4 py-3 text-[0.95rem] font-semibold"
            >
              Talk to us
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
