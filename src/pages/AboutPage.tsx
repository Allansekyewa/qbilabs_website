import { type Page } from '@/types';
import { ArrowUpRight } from 'lucide-react';

const timeline = [
  { year: '2019', title: 'Started building', desc: 'Three engineers, one rented office, a commitment to building software that works in East African conditions.' },
  { year: '2021', title: 'First product in production', desc: 'Launched a loan and savings management platform for rural cooperatives — our first system serving 10,000+ end users.' },
  { year: '2023', title: 'Team grows to 12', desc: 'Brought on senior engineers in data engineering and mobile. Shifted fully to in-house product development.' },
  { year: '2025', title: 'Cross-border reach', desc: 'Products running in Uganda, Kenya, Rwanda, and Tanzania. Operating across borders and regulatory environments.' },
];

const values = [
  { title: "Build what's missing", body: "We build products for problems that existing software doesn't solve well in East Africa. If something good already exists, we use it instead of reinventing." },
  { title: 'Local context is an advantage', body: "Being in Uganda isn't a limitation we overcome. It's the reason our software fits the networks, devices, and workflows our users actually have." },
  { title: 'Engineers own products', body: 'No layer of project managers between the code and the product. The engineer building a feature is the one accountable for it working.' },
  { title: 'Stay technical', body: "Leadership still ships code. We don't promote people out of engineering — we make room for them to lead while still building." },
];

export function AboutPage({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <div className="pt-28 sm:pt-32">
      {/* Header */}
      <section className="pb-16 sm:pb-20 border-b border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <span className="font-display text-xs uppercase tracking-[0.2em] text-deep">About</span>
              <h1 className="mt-5 font-display font-semibold text-display-lg text-ink text-balance">
                A software company that chose to build from Uganda.
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pt-3">
              <p className="text-ink/70 text-lg leading-relaxed">
                QbiLabs is twelve engineers, designers, and data specialists
                building in-house software for East Africa. We're not an
                agency and we're not a startup chasing funding — we're a
                company that builds and operates its own products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story — asymmetric with pull quote */}
      <section className="py-20 sm:py-28">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink leading-snug text-balance">
                We started QbiLabs because the software being built for East
                African operations kept missing the point.
              </h2>
              <div className="mt-7 space-y-5 text-ink/75 text-lg leading-relaxed">
                <p>
                  Too many platforms were imported from elsewhere, designed for
                  always-on broadband and users who'd never seen a USSD code.
                  They broke the moment they met real conditions — a dropped MTN
                  session, a district office on prepaid data, a cooperative whose
                  members transact over feature phones.
                </p>
                <p>
                  So in 2019 we started building our own. Offline-first by
                  default. Mobile money and USSD as first-class citizens, not
                  integrations bolted on later. Products we use ourselves
                  before anyone else does.
                </p>
                <p>
                  Six years in, we've shipped products for fintech, logistics,
                  and health networks across five countries. We're still here.
                  We're still technical. And we're still building for the
                  conditions here — while shipping software that runs anywhere.
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="bg-deep text-paper p-8 lg:sticky lg:top-24">
                <p className="font-display text-xl leading-relaxed text-balance">
                  "We don't want to be the biggest company in the region. We
                  want to be the one that builds the software people rely on
                  when it has to work."
                </p>
                <p className="mt-6 text-sm text-paper/60">
                  — Company principle, written on the wall
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 sm:py-28 bg-mist border-y border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <h2 className="font-display font-semibold text-display-md text-ink mb-14 text-balance">
            Six years, built steadily.
          </h2>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-px bg-rule hidden sm:block" />
            {timeline.map((t) => (
              <div key={t.year} className="grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 pb-10 last:pb-0 relative">
                <div className="sm:col-span-2 flex items-start gap-4">
                  <span className="hidden sm:block w-3 h-3 bg-deep absolute -left-[5px] top-1.5" />
                  <span className="font-display text-3xl font-semibold text-deep sm:hidden">{t.year}</span>
                  <span className="font-display text-2xl font-semibold text-deep hidden sm:block">{t.year}</span>
                </div>
                <div className="sm:col-span-9 sm:col-start-4">
                  <h3 className="font-display text-xl font-semibold text-ink">{t.title}</h3>
                  <p className="mt-2 text-ink/70 leading-relaxed max-w-2xl">{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 sm:py-28">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <h2 className="font-display font-semibold text-display-md text-ink mb-4 text-balance">
            What we believe.
          </h2>
          <p className="text-ink/65 text-lg max-w-xl mb-14">
            The principles that shape how we hire, how we build, and what we choose to build.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-rule border border-rule">
            {values.map((v) => (
              <div key={v.title} className="bg-paper p-8">
                <h3 className="font-display text-xl font-semibold text-ink">{v.title}</h3>
                <p className="mt-3 text-ink/70 leading-relaxed">{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="border-t border-rule pt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-semibold text-ink">Want to build with us?</h2>
              <p className="mt-2 text-ink/65">We're hiring engineers. See open roles.</p>
            </div>
            <button
              onClick={() => onNavigate('careers')}
              className="inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 font-medium hover:bg-deep transition-colors"
            >
              View open roles <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
