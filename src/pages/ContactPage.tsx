import { ArrowUpRight, Mail, MapPin, Clock, Phone } from 'lucide-react';

export function ContactPage() {
  return (
    <div className="pt-20 sm:pt-24">
      {/* Header */}
      <section className="pb-16 sm:pb-20 border-b border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <span className="font-display text-xs uppercase tracking-[0.2em] text-deep">Contact</span>
              <h1 className="mt-5 font-display font-semibold text-display-lg text-ink text-balance">
                Let's talk.
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pt-3">
              <p className="text-ink/70 text-lg leading-relaxed">
                Whether you're interested in partnering, want early access to a
                product, or are curious about joining the team — reach out
                directly. We read everything and reply within a week.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact info */}
      <section className="py-16 sm:py-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

            {/* Primary CTA */}
            <div className="lg:col-span-7 space-y-6">
              <div className="bg-deep text-paper p-10 sm:p-14">
                <h2 className="font-display text-2xl font-semibold">Send us an email</h2>
                <p className="mt-3 text-paper/70 text-lg max-w-md">
                  The fastest way to reach us. Tell us what you're after —
                  partnership, early access, a role, or just a conversation.
                </p>
                <a
                  href="mailto:alsekx@gmail.com"
                  className="mt-8 inline-flex items-center gap-2 bg-paper text-ink px-6 py-3.5 font-medium hover:bg-deep-200 transition-colors"
                >
                  alsekx@gmail.com <ArrowUpRight size={18} />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-rule border border-rule">
                <div className="bg-paper p-7">
                  <h3 className="font-display text-sm uppercase tracking-[0.15em] text-ink/40 mb-4">Careers</h3>
                  <a
                    href="mailto:careers@qbilabs.ug"
                    className="inline-flex items-center gap-1.5 font-medium text-deep hover:text-ink transition-colors"
                  >
                    careers@qbilabs.ug <ArrowUpRight size={15} />
                  </a>
                  <p className="mt-2 text-sm text-ink/60">Open roles and unsolicited portfolios.</p>
                </div>
                <div className="bg-paper p-7">
                  <h3 className="font-display text-sm uppercase tracking-[0.15em] text-ink/40 mb-4">Press</h3>
                  <a
                    href="mailto:press@qbilabs.ug"
                    className="inline-flex items-center gap-1.5 font-medium text-deep hover:text-ink transition-colors"
                  >
                    press@qbilabs.ug <ArrowUpRight size={15} />
                  </a>
                  <p className="mt-2 text-sm text-ink/60">Media enquiries and press requests.</p>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="lg:sticky lg:top-24 space-y-8">
                <div className="bg-deep text-paper p-8">
                  <h3 className="font-display text-lg font-semibold">Direct lines</h3>
                  <div className="mt-5 space-y-4 text-[0.95rem]">
                    <a href="mailto:alsekx@gmail.com" className="flex items-start gap-3 text-paper/80 hover:text-paper transition-colors">
                      <Mail size={18} className="text-deep-200 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-paper/60 text-xs uppercase tracking-wider">General</p>
                        <p>alsekx@gmail.com</p>
                      </div>
                    </a>
                    <a href="tel:0761439068" className="flex items-start gap-3 text-paper/80 hover:text-paper transition-colors">
                      <Phone size={18} className="text-deep-200 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-paper/60 text-xs uppercase tracking-wider">Phone</p>
                        <p>0761439068</p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="border border-rule p-8">
                  <h3 className="font-display text-lg font-semibold text-ink">Company</h3>
                  <div className="mt-5 space-y-4 text-[0.95rem] text-ink/70">
                    <p className="flex items-start gap-3">
                      <MapPin size={18} className="text-deep shrink-0 mt-0.5" />
                      Wakiso District — Greater Kampala, Uganda
                    </p>
                    <p className="flex items-start gap-3">
                      <Clock size={18} className="text-deep shrink-0 mt-0.5" />
                      Mon – Fri, 9:00 – 17:00 EAT
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
