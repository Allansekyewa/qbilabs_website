import { ArrowUpRight } from 'lucide-react';
import { Logo } from './Logo';
import { InstagramIcon, TikTokIcon, XIcon } from './SocialIcons';
import { navItems } from '@/types';
import { company } from '@/data/company';
import { assetUrl } from '@/lib/assetUrl';
import { scrollTo } from '@/lib/scroll';

const socialLinks = [
  { label: 'TikTok', href: company.social.tiktok, Icon: TikTokIcon },
  { label: 'Instagram', href: company.social.instagram, Icon: InstagramIcon },
  { label: 'X', href: company.social.x, Icon: XIcon },
];

const accreditations = [
  {
    src: '/images/ursb.png',
    alt: 'Uganda Registration Services Bureau',
    className: 'h-20 sm:h-[5.5rem] w-20 sm:w-[5.5rem] object-contain mix-blend-screen',
  },
  {
    src: '/images/pdpo.png',
    alt: 'Personal Data Protection Office',
    className: 'h-[4.5rem] sm:h-20 w-auto max-w-[13.5rem] object-contain mix-blend-screen',
  },
  {
    src: '/images/nita2.png',
    alt: 'National Information Technology Authority Uganda',
    className: 'h-14 sm:h-16 w-auto max-w-[12rem] object-contain rounded-md',
  },
];

export function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="max-w-page mx-auto px-5 sm:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <Logo onClick={() => scrollTo('home')} size={32} inverted />
            <div className="mt-5">
              <p className="font-display text-[0.72rem] uppercase tracking-section text-white/40 mb-3">
                Accredited by
              </p>
              <ul className="flex flex-wrap items-center gap-4 sm:gap-5">
                {accreditations.map((item) => (
                  <li key={item.src}>
                    <img
                      src={assetUrl(item.src)}
                      alt={item.alt}
                      className={item.className}
                    />
                  </li>
                ))}
              </ul>
            </div>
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
                  href={company.emailHref}
                  target="_blank"
                  rel="noreferrer"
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

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-[0.75rem] text-white/40">
            © {new Date().getFullYear()} {company.legalName}
          </p>
          <div className="flex items-center gap-2.5">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`QbiLabs on ${label}`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/75 hover:text-white hover:border-white/35 hover:bg-white/5 transition-colors"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
