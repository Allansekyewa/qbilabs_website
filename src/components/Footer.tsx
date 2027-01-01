import { ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { navItems } from '@/types';
import { company } from '@/data/company';
import { scrollTo } from '@/lib/scroll';

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-page mx-auto px-5 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <Logo onClick={() => scrollTo('home')} size={32} inverted />
            <p className="mt-5 text-white/60 text-[0.95rem] leading-relaxed max-w-sm">
              {company.legalName} designs, implements, and supports IT systems,
              software, infrastructure, and proprietary technology products.
            </p>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <h4 className="font-display text-[0.72rem] uppercase tracking-section text-white/40 mb-4">
              Company
            </h4>
            <ul className="space-y-2.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="text-white/75 hover:text-white text-[0.9rem] transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
              <li>
                <button
                  onClick={() => scrollTo('contact')}
                  className="text-white/75 hover:text-white text-[0.9rem] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h4 className="font-display text-[0.72rem] uppercase tracking-section text-white/40 mb-4">
              Contact
            </h4>
            <ul className="space-y-2.5 text-[0.9rem]">
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="text-white/75 hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  {company.email} <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a
                  href={company.phoneHref}
                  className="text-white/75 hover:text-white inline-flex items-center gap-1 transition-colors"
                >
                  {company.phone} <ArrowUpRight size={13} />
                </a>
              </li>
              <li className="text-white/45 pt-1">{company.location}</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 text-[0.75rem] text-white/40">
          <p>
            © {new Date().getFullYear()} {company.legalName}
          </p>
        </div>
      </div>
    </footer>
  );
}
