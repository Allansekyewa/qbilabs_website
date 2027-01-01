import { ArrowUpRight, Wallet, Check } from 'lucide-react';
import { KoddlyLogo } from '@/components/KoddlyLogo';
import { SiteImage } from '@/components/SiteImage';
import { scrollTo } from '@/lib/scroll';

const products = [
  {
    icon: null,
    name: 'Koddly',
    tagline: 'QR ordering, event ticketing & rent collection.',
    status: 'In development',
    desc: 'A QR-code-based platform for restaurants and hotels to offer contactless menu ordering — customers scan, browse, and order from their phone. Koddly also handles event ticketing from sales to check-in, and rent collection for landlords and property managers.',
    features: [
      'QR code menu ordering',
      'Restaurant & hotel support',
      'Event ticketing & sales',
      'Contactless ordering flow',
      'Real-time order management',
      'Check-in & verification',
      'Rent collection',
      'Landlord & tenant management',
    ],
    gallery: [
      { src: '/images/koddly-rent.jpg', alt: 'A tenant paying rent from a laptop at home' },
      { src: '/images/koddly-service.jpg', alt: 'Hospitality staff holding an order ticket' },
      { src: '/images/koddly-tenant.jpg', alt: 'A tenant checking a payment on a phone' },
    ],
  },
  {
    icon: Wallet,
    name: 'Stiz',
    tagline: 'Wallet for schools & students.',
    status: 'In development',
    desc: 'A digital wallet designed for schools and students to manage upkeep money. Students receive funds, spend at approved vendors, and track their balance — while schools and parents oversee spending with controls and visibility.',
    features: [
      'Student digital wallet',
      'School & parent oversight',
      'Vendor payments & approvals',
      'Spending controls & limits',
      'Balance & transaction history',
      'Top-up & transfer between students',
    ],
    gallery: [
      { src: '/images/stiz-oversight.jpg', alt: 'A school administrator and a parent reviewing a student wallet on a tablet' },
    ],
  },
];

const process = [
  { step: 'Build', desc: 'We design and develop the product around a real operational problem.' },
  { step: 'Deploy', desc: 'We implement, integrate, and train the teams who will use it.' },
  { step: 'Support', desc: 'We stay on for maintenance and product support after launch.' },
  { step: 'Improve', desc: 'We keep shipping fixes and improvements once the product is in use.' },
];

export function ProductsPage() {
  return (
    <div>
      <section className="pt-16 sm:pt-20 pb-14 sm:pb-16 border-b border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <p className="section-label">Products</p>
              <h2 className="mt-5 font-display font-semibold text-display-lg text-ink text-balance">
                Proprietary software products and platforms.
              </h2>
            </div>
            <div className="lg:col-span-4 lg:pt-10">
              <p className="text-ink/60 text-lg leading-relaxed">
                We develop and support our own platforms alongside client
                services work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="max-w-page mx-auto px-5 sm:px-8">
          {products.map((s, i) => (
            <div key={s.name} className="py-14 sm:py-16 border-b border-rule">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3">
                    {s.name === 'Koddly' ? (
                      <KoddlyLogo size={36} />
                    ) : (
                      <div className="w-9 h-9 bg-deep text-paper flex items-center justify-center">
                        {s.icon && <s.icon size={18} strokeWidth={1.5} />}
                      </div>
                    )}
                    <span className="font-display text-xs text-ink/35 tabular-nums">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <div className="mt-6 flex flex-wrap items-baseline gap-3">
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-ink">{s.name}</h3>
                    <span className="text-[0.65rem] uppercase tracking-wider text-ink/45">
                      {s.status}
                    </span>
                  </div>
                  <p className="mt-2 font-display text-[0.95rem] text-deep font-medium">{s.tagline}</p>
                  <p className="mt-4 text-ink/65 leading-relaxed">{s.desc}</p>
                  <h4 className="section-label mt-8 mb-5 text-ink/40">Capabilities</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
                    {s.features.map((d) => (
                      <li key={d} className="flex items-start gap-2.5">
                        <Check size={16} className="text-deep shrink-0 mt-1" strokeWidth={2} />
                        <span className="text-[0.95rem] text-ink/75 leading-snug">{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="lg:col-span-7">
                  {s.gallery.length === 1 ? (
                    <div className="photo-frame aspect-[16/11]">
                      <SiteImage src={s.gallery[0].src} alt={s.gallery[0].alt} />
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-3">
                      <div className="photo-frame col-span-2 aspect-[16/9]">
                        <SiteImage src={s.gallery[0].src} alt={s.gallery[0].alt} />
                      </div>
                      {s.gallery.slice(1).map((image) => (
                        <div key={image.src} className="photo-frame aspect-[4/5]">
                          <SiteImage src={image.src} alt={image.alt} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-mist/70 border-b border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <h2 className="font-display font-semibold text-display-md text-ink mb-12 text-balance max-w-xl">
            From development to supported operation.
          </h2>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {process.map((p, i) => (
              <li key={p.step}>
                <span className="font-display text-sm font-medium text-deep/40 tabular-nums">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{p.step}</h3>
                <p className="mt-2 text-[0.9rem] text-ink/60 leading-relaxed">{p.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-page mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">
              Product enquiry or partnership
            </h2>
            <p className="mt-2 text-ink/55 max-w-md">
              Ask about Koddly, Stiz, licensing, distribution, or a related
              technology partnership.
            </p>
          </div>
          <button onClick={() => scrollTo('contact')} className="btn-primary shrink-0">
            Get in touch <ArrowUpRight size={17} />
          </button>
        </div>
      </section>
    </div>
  );
}
