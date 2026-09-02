import { ArrowUpRight, ArrowDown, Wallet } from 'lucide-react';
import { KoddlyLogo } from '@/components/KoddlyLogo';

const products = [
  {
    icon: null,
    name: 'Koddly',
    tagline: 'QR menu ordering & event ticketing',
    desc: 'A QR-code-based platform for restaurants and hotels to offer contactless menu ordering. Customers scan, browse, and order from their phone. Koddly also handles ticketing for events — from sales to check-in.',
    status: 'In development',
  },
  {
    icon: Wallet,
    name: 'Stiz',
    tagline: 'Wallet for schools & students',
    desc: 'A digital wallet for schools and students to manage upkeep money. Students receive funds, spend at approved vendors, and track balances — while schools and parents oversee spending with controls and visibility.',
    status: 'Coming soon',
  },
];

const principles = [
  { n: '01', title: 'Build for the conditions here', body: 'Intermittent power, mobile data caps, USSD fallbacks. We engineer for the environment our users actually live in — then ship globally.' },
  { n: '02', title: 'Own the hard layer', body: 'Payments reconciliation, government API quirks, offline sync. The unglamorous infrastructure is where reliability is won or lost.' },
  { n: '03', title: 'We use what we ship', body: "Every product is used internally first. If it doesn't survive our own operations, it doesn't leave the building." },
  { n: '04', title: 'Measure, then ship', body: 'We instrument what we deploy. Decisions come from logs and metrics, not hunches about what users want.' },
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export function HomePage() {
  return (
    <div>
      {/* HERO */}
      <section className="relative pt-28 sm:pt-32 pb-16 sm:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-paper/40 to-paper" aria-hidden />
        <div className="relative max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-end">
            <div className="lg:col-span-8 animate-fade-up">
              <div className="flex items-center gap-3 mb-6">
                <span className="h-px w-10 bg-deep" />
                <span className="font-display text-xs uppercase tracking-[0.2em] text-deep font-medium">
                  Software company · Uganda
                </span>
              </div>
              <h1 className="font-display font-semibold text-display-lg text-ink text-balance">
                We build in-house software for East Africa and beyond.
              </h1>
              <p className="mt-7 text-lg text-ink/70 leading-relaxed max-w-xl">
                QbiLabs is a software company in Uganda, just outside Kampala.
                We design, build, and operate our own platforms, mobile apps,
                and data systems — technology engineered for how things work
                here, and built to travel further.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => scrollTo('products')}
                  className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 font-medium hover:bg-deep transition-colors"
                >
                  See what we build
                  <ArrowUpRight size={18} />
                </button>
                <button
                  onClick={() => scrollTo('about')}
                  className="inline-flex items-center gap-2 text-ink font-medium px-2 py-3.5 border-b-2 border-ink hover:border-deep hover:text-deep transition-colors"
                >
                  Learn about us
                </button>
              </div>
            </div>

            {/* Stat panel */}
            <div className="lg:col-span-4 lg:pb-2 animate-fade-up" style={{ animationDelay: '0.12s' }}>
              <div className="bg-deep text-paper p-7 sm:p-8">
                <p className="font-display text-5xl font-semibold leading-none">2019</p>
                <p className="mt-3 text-paper/70 text-sm">
                  Year we started building. Six years of shipped systems later, we're still here.
                </p>
                <div className="mt-7 pt-6 border-t border-paper/20 space-y-5">
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-paper/60 text-sm">Products in development</p>
                    <p className="font-display text-2xl font-semibold">2</p>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-paper/60 text-sm">Engineers on team</p>
                    <p className="font-display text-2xl font-semibold">12</p>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-paper/60 text-sm">Countries reached</p>
                    <p className="font-display text-2xl font-semibold">5</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 flex items-center gap-2 text-ink/40 text-sm">
            <ArrowDown size={16} className="animate-bounce" />
            <span>What we do</span>
          </div>
        </div>
      </section>

      {/* PRODUCTS PREVIEW */}
      <section className="py-20 sm:py-28 bg-mist border-y border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14">
            <div className="lg:col-span-5">
              <h2 className="font-display font-semibold text-display-md text-ink text-balance">
                What we're building.
              </h2>
            </div>
            <div className="lg:col-span-6 lg:col-start-7 flex items-end">
              <p className="text-ink/70 text-lg leading-relaxed">
                Two products in active development, each solving a real
                problem we see across East Africa.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-rule border border-rule">
            {products.map((s) => (
              <div
                key={s.name}
                className="bg-paper p-7 sm:p-8 group hover:bg-deep hover:text-paper transition-colors duration-300"
              >
                <div className="flex items-center justify-between">
                  {s.name === 'Koddly' ? (
                    <KoddlyLogo size={26} />
                  ) : s.icon ? (
                    <s.icon size={26} className="text-deep group-hover:text-paper transition-colors" strokeWidth={1.5} />
                  ) : null}
                  <span className="shrink-0 text-[0.7rem] uppercase tracking-wider text-ink/50 border border-rule px-2 py-1 group-hover:text-paper/60 group-hover:border-paper/30 transition-colors">
                    {s.status}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold">{s.name}</h3>
                <p className="mt-1 font-display text-sm text-deep group-hover:text-paper/80 transition-colors">{s.tagline}</p>
                <p className="mt-2.5 text-[0.95rem] leading-relaxed text-ink/65 group-hover:text-paper/75 transition-colors">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <button
              onClick={() => scrollTo('products')}
              className="inline-flex items-center gap-2 font-medium text-ink hover:text-deep transition-colors border-b-2 border-ink hover:border-deep pb-1"
            >
              See product details <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </section>

      {/* PRINCIPLES */}
      <section className="py-20 sm:py-28">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
              <span className="font-display text-xs uppercase tracking-[0.2em] text-deep">
                How we work
              </span>
              <h2 className="mt-4 font-display font-semibold text-display-md text-ink text-balance">
                Four principles, no buzzwords.
              </h2>
              <p className="mt-5 text-ink/65 leading-relaxed">
                The engineering culture at QbiLabs. It shapes what we build,
                how we build it, and who we hire.
              </p>
            </div>
            <div className="lg:col-span-7 lg:col-start-6">
              <div className="divide-y divide-rule border-y border-rule">
                {principles.map((p) => (
                  <div key={p.n} className="py-7 grid grid-cols-[auto_1fr] gap-6">
                    <span className="font-display text-2xl font-medium text-deep/40">{p.n}</span>
                    <div>
                      <h3 className="font-display text-xl font-semibold text-ink">{p.title}</h3>
                      <p className="mt-2 text-ink/70 leading-relaxed">{p.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-28">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="bg-ink text-paper p-10 sm:p-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h2 className="font-display font-semibold text-display-md text-balance">
                Interested in what we're building?
              </h2>
              <p className="mt-4 text-paper/70 text-lg max-w-lg">
                Whether you're looking to partner, want early access, or are
                curious about joining the team — we'd like to hear from you.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <button
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 bg-paper text-ink px-6 py-4 font-medium hover:bg-deep hover:text-paper transition-colors"
              >
                Get in touch <ArrowUpRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
