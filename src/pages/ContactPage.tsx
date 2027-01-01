import { ArrowUpRight, Mail, MapPin, Clock, Phone } from 'lucide-react';
import { SiteImage } from '@/components/SiteImage';
import { company } from '@/data/company';

const channels = [
  {
    title: 'IT services',
    body: 'Software, integration, infrastructure, security, cloud, hardware, consultancy, managed support, or staff augmentation.',
  },
  {
    title: 'Products',
    body: 'Koddly, Stiz, implementation, and product support.',
  },
  {
    title: 'Partnerships',
    body: 'Technology partnerships, distribution, and other collaborations.',
  },
  {
    title: 'Careers and training',
    body: 'Open roles and training enquiries.',
  },
];

export function ContactPage() {
  return (
    <div>
      <section className="pt-16 sm:pt-20 pb-14 sm:pb-16 border-b border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <p className="section-label">Contact</p>
              <h2 className="mt-5 font-display font-semibold text-display-lg text-ink text-balance">
                Talk to {company.shortName}.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pt-10">
              <p className="text-ink/60 text-lg leading-relaxed">
                Reach {company.legalName} for services, products, partnerships,
                or careers.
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
                  The fastest way to reach the company. Say whether you need a
                  service, a product conversation, a partnership, or a role.
                </p>
                <a
                  href={company.emailHref}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-6 btn-primary inline-flex"
                >
                  {company.email} <ArrowUpRight size={17} />
                </a>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 border-t border-rule pt-10">
                {channels.map((channel) => (
                  <div key={channel.title}>
                    <h3 className="font-display text-base font-semibold text-ink">{channel.title}</h3>
                    <p className="mt-2 text-sm text-ink/55 leading-relaxed">{channel.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-4 lg:col-start-9">
              <div className="lg:sticky lg:top-28 space-y-8">
                <div className="photo-frame aspect-[4/3]">
                  <SiteImage
                    src="/images/office-kampala.jpg"
                    alt="A quiet office reception"
                  />
                </div>
                <div className="rounded-2xl border border-rule p-7 sm:p-8 bg-white shadow-card">
                  <h3 className="font-display text-base font-semibold text-ink">
                    Direct lines
                  </h3>
                  <div className="mt-5 space-y-5 text-[0.95rem]">
                    <a
                      href={company.emailHref}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-start gap-3 text-ink/70 hover:text-deep transition-colors"
                    >
                      <Mail size={17} className="text-deep shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[0.65rem] uppercase tracking-section text-ink/40">
                          General
                        </p>
                        <p className="mt-0.5">{company.email}</p>
                      </div>
                    </a>
                    <a
                      href={company.phoneHref}
                      className="flex items-start gap-3 text-ink/70 hover:text-deep transition-colors"
                    >
                      <Phone size={17} className="text-deep shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[0.65rem] uppercase tracking-section text-ink/40">
                          Phone
                        </p>
                        <p className="mt-0.5">{company.phone}</p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="px-1 space-y-4 text-[0.95rem] text-ink/60">
                  <p className="flex items-start gap-3">
                    <MapPin size={17} className="text-deep shrink-0 mt-0.5" />
                    {company.location}
                  </p>
                  <p className="flex items-start gap-3">
                    <Clock size={17} className="text-deep shrink-0 mt-0.5" />
                    Mon – Fri, 9:00 – 17:00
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
