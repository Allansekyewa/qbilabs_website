import { ArrowUpRight, MapPin, Mail, Phone } from 'lucide-react';
import { Logo } from './Logo';
import { navItems, type Page } from '@/types';

export function Footer({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <footer className="bg-ink text-paper">
      <div className="max-w-page mx-auto px-5 sm:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <div className="[&_span]:text-paper [&_.fill-paper]:fill-paper">
              <Logo onClick={onNavigate} size={30} />
            </div>
            <p className="mt-5 text-paper/70 text-[0.95rem] leading-relaxed max-w-sm">
              A software company in Uganda. We build in-house products
              for East Africa — and the ones that travel beyond.
            </p>
            <div className="mt-6 space-y-2 text-[0.875rem] text-paper/60">
              <p className="flex items-center gap-2">
                <MapPin size={15} className="text-deep-200" /> Wakiso — Greater Kampala, Uganda
              </p>
              <p className="flex items-center gap-2">
                <Mail size={15} className="text-deep-200" /> alsekx@gmail.com
              </p>
              <p className="flex items-center gap-2">
                <Phone size={15} className="text-deep-200" /> 0761439068
              </p>
            </div>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h4 className="font-display text-xs uppercase tracking-[0.18em] text-paper/40 mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-paper/80 hover:text-paper text-[0.95rem] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-xs uppercase tracking-[0.18em] text-paper/40 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-[0.95rem]">
              <li>
                <a href="mailto:careers@qbilabs.ug" className="text-paper/80 hover:text-paper inline-flex items-center gap-1 transition-colors">
                  Careers <ArrowUpRight size={14} />
                </a>
              </li>
              <li>
                <a href="mailto:alsekx@gmail.com" className="text-paper/80 hover:text-paper inline-flex items-center gap-1 transition-colors">
                  Partnerships <ArrowUpRight size={14} />
                </a>
              </li>
              <li>
                <a href="mailto:press@qbilabs.ug" className="text-paper/80 hover:text-paper inline-flex items-center gap-1 transition-colors">
                  Press <ArrowUpRight size={14} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-paper/15 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[0.8rem] text-paper/50">
          <p>© {new Date().getFullYear()} QbiLabs Ltd. Registered in Uganda.</p>
          <p>Built in Uganda. Shipped everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
