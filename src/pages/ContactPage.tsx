import { ArrowUpRight, Mail, MapPin, Clock, Phone } from 'lucide-react';
import { SiteImage } from '@/components/SiteImage';

export function ContactPage() {
  return (
    <div>
      <section className="pt-16 sm:pt-20 pb-14 sm:pb-16 border-b border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <p className="section-label">Contact</p>
              <h2 className="mt-5 font-display font-semibold text-display-lg text-ink text-balance">
                Let&apos;s talk.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pt-10">
              <p className="text-ink/60 text-lg leading-relaxed">
                Partnerships, early access, or joining the team — reach out
                directly. We read everything and reply within a week.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12">
            <div className="lg:col-span-7 space-y-10">
              <div>
                <h3 className="font-display text-xl font-semibold text-ink">
                  General enquiries
                </h3>
                <p className="mt-3 text-ink/60 leading-relaxed max-w-md">
                  The fastest way to reach us. Tell us what you&apos;re after —
                  partnership, early access, a role, or a conversation.
                </p>
                <a
                  href="mailto:alsekx@gmail.com"
                  className="mt-6 btn-primary inline-flex"
                >
                  alsekx@gmail.com <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-rule pt-10">
                <div>
                  <h3 className="section-label text-ink/40 mb-3">Careers</h3>
                  <a
                    href="mailto:careers@qbilabs.ug"
                    className="inline-flex items-center gap-1.5 font-medium text-deep hover:text-ink transition-colors"
                  >
                    careers@qbilabs.ug <ArrowUpRight size={14} />
                  </a>
                  <p className="mt-2 text-sm text-ink/50">
                    Open roles and unsolicited portfolios.
                  </p>
                </div>
                <div>
                  <h3 className="section-label text-ink/40 mb-3">Press</h3>
                  <a
                    href="mailto:press@qbilabs.ug"
                    className="inline-flex items-center gap-1.5 font-medium text-deep hover:text-ink transition-colors"
                  >
                    press@qbilabs.ug <ArrowUpRight size={14} />
                  </a>
                  <p className="mt-2 text-sm text-ink/50">
                    Media enquiries and press requests.
                  </p>
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="lg:sticky lg:top-28 space-y-8">
                <div className="photo-frame aspect-[4/3]">
                  <SiteImage
                    src="/images/office-kampala.jpg"
                    alt="A quiet office reception in Greater Kampala"
                  />
                </div>
                <div className="border border-rule p-7 sm:p-8 bg-paper">
                  <h3 className="font-display text-base font-semibold text-ink">
                    Direct lines
                  </h3>
                  <div className="mt-5 space-y-5 text-[0.95rem]">
                    <a
                      href="mailto:alsekx@gmail.com"
                      className="flex items-start gap-3 text-ink/70 hover:text-deep transition-colors"
                    >
                      <Mail size={17} className="text-deep shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[0.65rem] uppercase tracking-section text-ink/40">
                          General
                        </p>
                        <p className="mt-0.5">alsekx@gmail.com</p>
                      </div>
                    </a>
                    <a
                      href="tel:0761439068"
                      className="flex items-start gap-3 text-ink/70 hover:text-deep transition-colors"
                    >
                      <Phone size={17} className="text-deep shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[0.65rem] uppercase tracking-section text-ink/40">
                          Phone
                        </p>
                        <p className="mt-0.5">0761439068</p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="px-1 space-y-4 text-[0.95rem] text-ink/60">
                  <p className="flex items-start gap-3">
                    <MapPin size={17} className="text-deep shrink-0 mt-0.5" />
                    Wakiso District — Greater Kampala, Uganda
                  </p>
                  <p className="flex items-start gap-3">
                    <Clock size={17} className="text-deep shrink-0 mt-0.5" />
                    Mon – Fri, 9:00 – 17:00 EAT
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
