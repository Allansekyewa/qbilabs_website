import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { navItems } from '@/types';
import { scrollTo } from '@/lib/scroll';

const sectionIds = [...navItems.map((item) => item.id), 'contact'];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? 'bg-paper/95 backdrop-blur-md border-b border-rule'
          : 'bg-paper/80 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <nav className="max-w-page mx-auto px-5 sm:px-8 h-[4.25rem] flex items-center justify-between">
        <Logo onClick={() => go('home')} size={28} />
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => go(item.id)}
              className={`px-3.5 py-2 text-[0.875rem] font-medium transition-colors ${
                active === item.id ? 'text-ink' : 'text-ink/55 hover:text-ink'
              }`}
              aria-current={active === item.id ? 'true' : undefined}
            >
              {item.label}
            </button>
          ))}
          <button
            onClick={() => go('contact')}
            className={`ml-4 text-[0.875rem] font-medium link-underline ${
              active === 'contact' ? 'text-ink border-deep' : 'text-deep'
            }`}
          >
            Contact
          </button>
        </div>
        <button
          className="md:hidden p-2 -mr-2 text-ink/80"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>
      {open && (
        <div className="md:hidden bg-paper border-b border-rule">
          <div className="px-5 py-3 flex flex-col">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => go(item.id)}
                className="text-left px-1 py-3.5 text-[0.95rem] font-medium text-ink/75 border-b border-rule/70"
              >
                {item.label}
              </button>
            ))}
            <button
              onClick={() => go('contact')}
              className="text-left px-1 py-3.5 text-[0.95rem] font-medium text-deep"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
