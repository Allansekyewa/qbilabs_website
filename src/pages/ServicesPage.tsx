import { ArrowUpRight } from 'lucide-react';
import { engagement, services } from '@/data/company';
import { scrollTo } from '@/lib/scroll';

export function ServicesPage() {
  return (
    <div>
      <section className="pt-14 sm:pt-16 pb-10 border-b border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <p className="section-label">Services</p>
          <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display font-semibold text-display-md text-ink text-balance max-w-xl">
              IT systems, infrastructure, and support.
            </h2>
            <p className="text-ink/60 max-w-sm sm:text-right">
              Software, networks, security, cloud, hardware, and managed IT.
            </p>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-12 border-b border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
            {services.map((service) => (
              <article key={service.n} className="border-t border-rule pt-5">
                <div className="flex items-baseline gap-3">
                  <p className="font-display text-sm font-medium text-deep/40 tabular-nums">{service.n}</p>
                  <h3 className="font-display text-lg font-semibold text-ink">{service.title}</h3>
                </div>
                <p className="mt-2 text-[0.95rem] text-ink/65">{service.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-14 bg-mist/70 border-b border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <p className="section-label">How we engage</p>
          <h2 className="mt-3 font-display font-semibold text-xl sm:text-2xl text-ink">
            Project work, managed support, or people on your team.
          </h2>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {engagement.map((item) => (
              <div key={item.title} className="border-t border-rule pt-4">
                <h3 className="font-display text-base font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm text-ink/60">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-14">
        <div className="max-w-page mx-auto px-5 sm:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">
              Discuss a service or engagement
            </h2>
            <p className="mt-1.5 text-ink/55">Tell us the system or IT function you need covered.</p>
          </div>
          <button onClick={() => scrollTo('contact')} className="btn-primary shrink-0">
            Contact us <ArrowUpRight size={17} />
          </button>
        </div>
      </section>
    </div>
  );
}
