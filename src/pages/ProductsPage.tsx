import { ArrowUpRight, Wallet, Check } from 'lucide-react';
import { KoddlyLogo } from '@/components/KoddlyLogo';

const products = [
  {
    icon: null,
    name: 'Koddly',
    tagline: 'QR menu ordering & event ticketing.',
    status: 'In development',
    desc: 'A QR-code-based platform that lets restaurants and hotels offer contactless menu ordering — customers scan, browse, and order from their phone. Koddly also handles ticketing for events, from sales to check-in, all in one system.',
    features: ['QR code menu ordering', 'Restaurant & hotel support', 'Event ticketing & sales', 'Contactless ordering flow', 'Real-time order management', 'Check-in & verification'],
  },
  {
    icon: Wallet,
    name: 'Stiz',
    tagline: 'Wallet for schools & students.',
    status: 'Coming soon',
    desc: 'A digital wallet designed for schools and students to manage upkeep money. Students receive funds, spend at approved vendors, and track their balance — while schools and parents oversee spending with controls and visibility.',
    features: ['Student digital wallet', 'School & parent oversight', 'Vendor payments & approvals', 'Spending controls & limits', 'Balance & transaction history', 'Top-up & transfer between students'],
  },
];

const process = [
  { step: 'Identify', desc: "We find problems in East African operations that existing software doesn't solve well — then decide whether to build our own." },
  { step: 'Prototype', desc: "A working prototype goes to real users within weeks. We learn fast, kill what doesn't work, and iterate on what does." },
  { step: 'Build', desc: 'Two-week sprints with the product live the whole time. We ship to production early and improve in the open.' },
  { step: 'Operate', desc: 'We run what we build. Monitoring, support, and continuous improvement — the product never leaves our hands.' },
];

function scrollTo(id: string) {
  const el = document.getElementById(id);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

export function ProductsPage() {
  return (
    <div className="pt-20 sm:pt-24">
      {/* Header */}
      <section className="pb-16 sm:pb-20 border-b border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8">
              <span className="font-display text-xs uppercase tracking-[0.2em] text-deep">Products</span>
              <h1 className="mt-5 font-display font-semibold text-display-lg text-ink text-balance">
                Software we design, build, and operate ourselves.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pt-4">
              <p className="text-ink/70 text-lg leading-relaxed">
                We don't build for outside clients. Every product here is
                ours — conceived, engineered, and maintained by the same team.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Product detail rows */}
      <section className="py-0">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          {products.map((s, i) => (
            <div
              key={s.name}
              className={`py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 border-b border-rule ${
                i % 2 === 1 ? 'lg:[direction:rtl]' : ''
              }`}
            >
              <div className={`lg:col-span-5 ${i % 2 === 1 ? 'lg:[direction:ltr]' : ''}`}>
                <div className="flex items-center gap-4">
                  {s.name === 'Koddly' ? (
                    <KoddlyLogo size={48} />
                  ) : (
                    <div className="w-12 h-12 bg-deep text-paper flex items-center justify-center">
                      {s.icon && <s.icon size={24} strokeWidth={1.5} />}
                    </div>
                  )}
                  <span className="font-display text-sm text-deep/50 font-medium">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
                <div className="mt-6 flex items-center gap-3">
                  <h2 className="font-display text-2xl sm:text-3xl font-semibold text-ink">{s.name}</h2>
                  <span className={`shrink-0 text-[0.7rem] uppercase tracking-wider px-2.5 py-1 border ${
                    s.status === 'In production'
                      ? 'text-deep border-deep/30 bg-deep/5'
                      : 'text-ink/50 border-rule bg-mist'
                  }`}>
                    {s.status}
                  </span>
                </div>
                <p className="mt-1.5 font-display text-base text-deep">{s.tagline}</p>
                <p className="mt-4 text-ink/70 leading-relaxed">{s.desc}</p>
              </div>
              <div className={`lg:col-span-6 lg:col-start-7 ${i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1 lg:[direction:ltr]' : ''}`}>
                <h3 className="font-display text-xs uppercase tracking-[0.18em] text-ink/40 mb-4">Capabilities</h3>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {s.features.map((d) => (
                    <li key={d} className="flex items-start gap-3 bg-mist p-4 border border-rule">
                      <Check size={18} className="text-deep shrink-0 mt-0.5" />
                      <span className="text-[0.95rem] text-ink/80">{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-20 sm:py-28 bg-mist border-y border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <h2 className="font-display font-semibold text-display-md text-ink mb-12 text-balance">
            How a product goes from idea to live.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-rule border border-rule">
            {process.map((p, i) => (
              <div key={p.step} className="bg-paper p-7">
                <span className="font-display text-4xl font-semibold text-deep/30">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-ink">{p.step}</h3>
                <p className="mt-2 text-[0.9rem] text-ink/65 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-24">
        <div className="max-w-page mx-auto px-5 sm:px-8 text-center">
          <h2 className="font-display font-semibold text-display-md text-ink text-balance">
            Want early access or a partnership?
          </h2>
          <p className="mt-4 text-ink/70 text-lg max-w-md mx-auto">
            We're selective about partners, but we're always open to a
            conversation with operators who need what we're building.
          </p>
          <button
            onClick={() => scrollTo('contact')}
            className="mt-8 inline-flex items-center gap-2 bg-ink text-paper px-6 py-3.5 font-medium hover:bg-deep transition-colors"
          >
            Get in touch <ArrowUpRight size={18} />
          </button>
        </div>
      </section>
    </div>
  );
}
