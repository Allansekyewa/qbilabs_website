import { ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { navItems } from '@/types';
import { company } from '@/data/company';
import { scrollTo } from '@/lib/scroll';

export function Footer() {
  return (
    <footer className="bg-deep text-paper">
      <div className="max-w-page mx-auto px-5 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <Logo onClick={() => scrollTo('home')} size={28} inverted />
            <p className="mt-5 text-paper/55 text-[0.95rem] leading-relaxed max-w-sm">
              {company.legalName}. IT systems, software, infrastructure, and
              technology services.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h4 className="font-display text-[0.65rem] uppercase tracking-section text-paper/35 mb-4">
              Navigate
            </h4>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="text-paper/70 hover:text-paper text-[0.9rem] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => scrollTo('contact')}
                  className="text-paper/70 hover:text-paper text-[0.9rem] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-[0.65rem] uppercase tracking-section text-paper/35 mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-[0.9rem]">
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="text-paper/70 hover:text-paper inline-flex items-center gap-1 transition-colors"
                >
                  {company.email} <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={company.phoneHref}
                  className="text-paper/70 hover:text-paper inline-flex items-center gap-1 transition-colors"
                >
                  {company.phone} <ArrowUpRight size={13} />
                </a>
              </li>
              <li className="text-paper/45 pt-1">
                {company.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-paper/10 text-[0.75rem] text-paper/35">
          <p>© {new Date().getFullYear()} {company.legalName}</p>
        </div>
      </div>
    </footer>
  );
}
