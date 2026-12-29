import { ArrowUpRight } from 'lucide-react';
import { SiteImage } from '@/components/SiteImage';
import { scrollTo } from '@/lib/scroll';

const timeline = [
  { year: '2019', title: 'Started building', desc: 'Three engineers, one rented office, a commitment to software that works in East African conditions.' },
  { year: '2021', title: 'First product in production', desc: 'Launched a loan and savings platform for rural cooperatives — our first system serving 10,000+ end users.' },
  { year: '2023', title: 'Team grows to 12', desc: 'Brought on senior engineers in data and mobile. Shifted fully to in-house product development.' },
  { year: '2025', title: 'Cross-border reach', desc: 'Products running in Uganda, Kenya, Rwanda, and Tanzania across borders and regulatory environments.' },
];

const values = [
  { title: "Build what's missing", body: "We build for problems existing software doesn't solve well in East Africa. If something good already exists, we use it." },
  { title: 'Local context is an advantage', body: "Being in Uganda isn't a limitation we overcome. It's why our software fits the networks, devices, and workflows users actually have." },
  { title: 'Engineers own products', body: 'No layer of project managers between the code and the product. The engineer building a feature is accountable for it working.' },
  { title: 'Stay technical', body: "Leadership still ships code. We don't promote people out of engineering — we make room for them to lead while still building." },
];

export function AboutPage() {
  return (
    <div>
      <section className="pt-16 sm:pt-20 pb-14 sm:pb-16 border-b border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <p className="section-label">About</p>
              <h2 className="mt-5 font-display font-semibold text-display-lg text-ink text-balance">
                A software company that chose to build from Uganda.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pt-10">
              <p className="text-ink/60 text-lg leading-relaxed">
                Twelve engineers, designers, and data specialists building
                in-house products for East Africa — not an agency, not a
                funding-stage theater.
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="photo-frame">
        <div className="aspect-[21/9] min-h-[220px] sm:min-h-[320px]">
          <SiteImage
            src="/images/kampala-street.jpg"
            alt="A Kampala street at late afternoon with traffic and pedestrians"
          />
        </div>
      </div>

      <section className="py-20 sm:py-28">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-ink leading-snug text-balance">
                We started QbiLabs because software built for East African
                operations kept missing the point.
              </h2>
              <div className="mt-8 space-y-5 text-ink/65 text-lg leading-relaxed">
                <p>
                  Too many platforms were imported from elsewhere — designed for
                  always-on broadband and users who&apos;d never seen a USSD
                  code. They broke on a dropped MTN session, prepaid data, or a
                  cooperative whose members transact on feature phones.
                </p>
                <p>
                  So in 2019 we started building our own. Offline-first by
                  default. Mobile money and USSD as first-class citizens.
                  Products we use ourselves before anyone else does.
                </p>
                <p>
                  Six years in, we&apos;ve shipped for fintech, logistics, and
                  health networks across five countries. Still technical. Still
                  building for the conditions here.
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="photo-frame aspect-[4/5] mb-8">
                <SiteImage
                  src="/images/hero-studio.jpg"
                  alt="The QbiLabs engineering studio"
                />
              </div>
              <blockquote className="border-l-2 border-deep pl-6">
                <p className="font-display text-lg sm:text-xl leading-relaxed text-ink text-balance">
                  We don&apos;t want to be the biggest company in the region. We
                  want to be the one that builds the software people rely on
                  when it has to work.
                </p>
                <footer className="mt-5 text-sm text-ink/40">
                  — Company principle
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-mist/70 border-y border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <h2 className="font-display font-semibold text-display-md text-ink mb-12 sm:mb-14 text-balance">
            Six years, built steadily.
          </h2>
          <div className="relative">
            <div className="absolute left-0 top-1 bottom-1 w-px bg-rule hidden sm:block" aria-hidden />
            {timeline.map((t) => (
              <div
                key={t.year}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-8 pb-10 last:pb-0 relative"
              >
                <div className="sm:col-span-2 flex items-start">
                  <span className="hidden sm:block w-2 h-2 bg-deep absolute -left-[3.5px] top-2.5 rounded-none" />
                  <span className="font-display text-2xl font-semibold text-deep tabular-nums">
                    {t.year}
                  </span>
                </div>
                <div className="sm:col-span-9 sm:col-start-4">
                  <h3 className="font-display text-lg sm:text-xl font-semibold text-ink">{t.title}</h3>
                  <p className="mt-2 text-ink/60 leading-relaxed max-w-2xl">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <h2 className="font-display font-semibold text-display-md text-ink mb-3 text-balance">
            What we believe.
          </h2>
          <p className="text-ink/55 text-lg max-w-xl mb-12">
            Principles that shape hiring, building, and what we choose to ship.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {values.map((v) => (
              <div key={v.title} className="border-t border-rule pt-6">
                <h3 className="font-display text-lg font-semibold text-ink">{v.title}</h3>
                <p className="mt-3 text-ink/60 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="border-t border-rule pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                Want to build with us?
              </h2>
              <p className="mt-2 text-ink/55">Get in touch and we&apos;ll talk.</p>
            </div>
            <button onClick={() => scrollTo('contact')} className="btn-primary">
              Contact us <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
