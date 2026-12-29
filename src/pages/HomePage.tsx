import { ArrowUpRight, Wallet } from 'lucide-react';
import { KoddlyLogo } from '@/components/KoddlyLogo';
import { SiteImage } from '@/components/SiteImage';
import { scrollTo } from '@/lib/scroll';

const products = [
  {
    name: 'Koddly',
    tagline: 'QR ordering, event ticketing & rent collection',
    desc: 'Contactless menu ordering for restaurants and hotels, event ticketing from sales to check-in, and rent collection for property managers.',
    status: 'In development',
    image: '/images/koddly-restaurant.jpg',
    alt: 'Guests at a restaurant table using their phones to order',
  },
  {
    name: 'Stiz',
    tagline: 'Wallet for schools & students',
    desc: 'A digital wallet for student upkeep — with school and parent oversight, approved vendors, and spending controls.',
    status: 'Coming soon',
    image: '/images/stiz-campus.jpg',
    alt: 'Students at a school canteen paying with a phone',
  },
];

const moments = [
  { src: '/images/koddly-scan.jpg', alt: 'A diner holding a phone after scanning a menu', caption: 'Scan and order' },
  { src: '/images/koddly-momo.jpg', alt: 'Two people reviewing a payment on a phone', caption: 'Pay on mobile money' },
  { src: '/images/koddly-rent.jpg', alt: 'A tenant reviewing a payment on a laptop and phone', caption: 'Collect rent cleanly' },
];

const principles = [
  { n: '01', title: 'Build for the conditions here', body: 'Intermittent power, mobile data caps, USSD fallbacks. We engineer for the environment our users actually live in — then ship globally.' },
  { n: '02', title: 'Own the hard layer', body: 'Payments reconciliation, government API quirks, offline sync. The unglamorous infrastructure is where reliability is won or lost.' },
  { n: '03', title: 'We use what we ship', body: "Every product is used internally first. If it doesn't survive our own operations, it doesn't leave the building." },
  { n: '04', title: 'Measure, then ship', body: 'We instrument what we deploy. Decisions come from logs and metrics, not hunches about what users want.' },
];

export function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden pt-28 sm:pt-32 pb-16 sm:pb-20">
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(10,37,64,0.09),transparent_55%),linear-gradient(180deg,#EEF1F4_0%,#F7F8FA_48%,#F7F8FA_100%)]"
          aria-hidden
        />
        <div className="relative max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-6 animate-fade-up">
              <p className="section-label mb-6">QbiLabs · Uganda</p>
              <h1 className="font-display font-semibold text-display-xl text-ink text-balance">
                Software built to run where it has to work.
              </h1>
              <p className="mt-7 text-lg sm:text-xl text-ink/60 leading-relaxed max-w-xl">
                We design, ship, and operate in-house products for East African
                conditions — not client projects, not demos.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                <button onClick={() => scrollTo('products')} className="btn-primary">
                  View products
                  <ArrowUpRight size={17} />
                </button>
                <button onClick={() => scrollTo('about')} className="btn-ghost link-underline">
                  About the company
                </button>
              </div>
            </div>
            <div className="lg:col-span-6 animate-fade-in">
              <div className="photo-frame aspect-[5/4] lg:aspect-[4/5]">
                <SiteImage
                  src="/images/hero-studio.jpg"
                  alt="Engineers working in a QbiLabs studio in Kampala"
                  priority
                />
              </div>
              <p className="mt-3 text-sm text-ink/45">Studio work in Kampala — products built and operated in-house.</p>
            </div>
          </div>

          <dl className="mt-14 sm:mt-16 grid grid-cols-3 gap-6 sm:gap-10 max-w-xl border-t border-rule pt-8">
            <div>
              <dt className="text-[0.7rem] uppercase tracking-section text-ink/40">Since</dt>
              <dd className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-ink">2019</dd>
            </div>
            <div>
              <dt className="text-[0.7rem] uppercase tracking-section text-ink/40">Team</dt>
              <dd className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-ink">12</dd>
            </div>
            <div>
              <dt className="text-[0.7rem] uppercase tracking-section text-ink/40">Countries</dt>
              <dd className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold text-ink">5</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="py-20 sm:py-28 border-t border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mb-12 sm:mb-16">
            <div className="lg:col-span-5">
              <p className="section-label">Products</p>
              <h2 className="mt-4 font-display font-semibold text-display-md text-ink text-balance">
                What we&apos;re building.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 flex items-end">
              <p className="text-ink/60 text-lg leading-relaxed">
                Two products in active development, each aimed at a concrete
                operational problem across East Africa.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {products.map((product) => (
              <article key={product.name} className="border border-rule bg-paper">
                <div className="photo-frame aspect-[16/11]">
                  <SiteImage src={product.image} alt={product.alt} />
                </div>
                <div className="p-6 sm:p-7">
                  <div className="flex items-center gap-3">
                    {product.name === 'Koddly' ? (
                      <KoddlyLogo size={28} />
                    ) : (
                      <Wallet size={26} className="text-deep" strokeWidth={1.5} />
                    )}
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">{product.name}</h3>
                      <p className="text-sm text-ink/45">{product.status}</p>
                    </div>
                  </div>
                  <p className="mt-4 font-display text-[0.95rem] text-deep font-medium">{product.tagline}</p>
                  <p className="mt-2 text-[0.975rem] leading-relaxed text-ink/65">{product.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8">
            <button onClick={() => scrollTo('products')} className="btn-ghost link-underline">
              Full product details <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <p className="section-label mb-6">In the field</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {moments.map((moment) => (
              <figure key={moment.caption}>
                <div className="photo-frame aspect-[4/3]">
                  <SiteImage src={moment.src} alt={moment.alt} />
                </div>
                <figcaption className="mt-3 text-sm text-ink/50">{moment.caption}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-mist/70 border-y border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <p className="section-label">How we work</p>
              <h2 className="mt-4 font-display font-semibold text-display-md text-ink text-balance">
                Four principles.
              </h2>
              <p className="mt-5 text-ink/60 leading-relaxed">
                The engineering culture at QbiLabs — what we build, how we
                build it, and who we hire.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="divide-y divide-rule">
                {principles.map((p) => (
                  <div key={p.n} className="py-7 first:pt-0 last:pb-0 grid grid-cols-[auto_1fr] gap-5 sm:gap-7">
                    <span className="font-display text-sm font-medium text-deep/45 pt-1 tabular-nums">{p.n}</span>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">{p.title}</h3>
                      <p className="mt-2 text-ink/65 leading-relaxed">{p.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-8 border-t border-rule pt-12">
            <div className="max-w-xl">
              <h2 className="font-display font-semibold text-display-md text-ink text-balance">
                Interested in what we&apos;re building?
              </h2>
              <p className="mt-4 text-ink/60 text-lg leading-relaxed">
                Partnerships, early access, or joining the team — we read every
                note and reply within a week.
              </p>
            </div>
            <button onClick={() => scrollTo('contact')} className="btn-primary shrink-0">
              Get in touch <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
