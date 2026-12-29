import { ArrowUpRight } from 'lucide-react';
import { SiteImage } from '@/components/SiteImage';
import { company, services } from '@/data/company';
import { scrollTo } from '@/lib/scroll';

const highlights = services.slice(0, 6);

export function HomePage() {
  return (
    <div>
      <section data-hero className="relative min-h-[100svh] overflow-hidden flex flex-col justify-end">
        <div className="absolute inset-0">
          <SiteImage
            src="/images/hero-tech-studio.jpg"
            alt="Engineers working at monitors in a QbiLabs studio above the city at dusk"
            priority
            className="object-[68%_center]"
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,12,22,0.82)_0%,rgba(7,12,22,0.55)_42%,rgba(7,12,22,0.22)_100%)]"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,12,22,0.45)_0%,transparent_28%,transparent_62%,rgba(7,12,22,0.72)_100%)]"
            aria-hidden
          />
        </div>

        <div className="relative max-w-page mx-auto w-full px-5 sm:px-8 pt-28 sm:pt-32 pb-14 sm:pb-16">
          <div className="max-w-2xl animate-fade-up">
            <p className="font-display text-[0.7rem] uppercase tracking-section text-paper/70 font-medium mb-6">
              {company.legalName}
            </p>
            <h1 className="font-display font-semibold text-display-xl text-paper text-balance">
              IT systems, software, and technology services.
            </h1>
            <p className="mt-7 text-lg sm:text-xl text-paper/75 leading-relaxed max-w-xl">
              We design, implement, integrate, and support digital solutions,
              infrastructure, and proprietary platforms.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
              <button
                onClick={() => scrollTo('services')}
                className="inline-flex items-center gap-2 bg-paper text-ink px-5 py-3 text-[0.95rem] font-medium transition-colors hover:bg-mist"
              >
                View services
                <ArrowUpRight size={17} />
              </button>
              <button
                onClick={() => scrollTo('contact')}
                className="inline-flex items-center gap-2 text-paper/85 font-medium text-[0.95rem] border-b border-paper/35 pb-0.5 transition-colors hover:text-paper hover:border-paper"
              >
                Talk to the company
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 mb-12 sm:mb-16">
            <div className="lg:col-span-6">
              <p className="section-label">What the company does</p>
              <h2 className="mt-4 font-display font-semibold text-display-md text-ink text-balance">
                Software, infrastructure, and IT operations.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:col-start-8 flex items-end">
              <p className="text-ink/60 text-lg leading-relaxed">
                Build, integrate, support, and keep running.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((service) => (
              <article key={service.n} className="border border-rule bg-paper p-6 sm:p-7">
                <p className="font-display text-sm font-medium text-deep/40 tabular-nums">{service.n}</p>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{service.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/65">{service.body}</p>
              </article>
            ))}
          </div>

          <div className="mt-10">
            <button onClick={() => scrollTo('services')} className="btn-ghost link-underline">
              All services <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
