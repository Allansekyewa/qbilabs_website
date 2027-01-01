import { ArrowUpRight } from 'lucide-react';
import { SiteImage } from '@/components/SiteImage';
import { company } from '@/data/company';
import { scrollTo } from '@/lib/scroll';

const points = [
  {
    title: 'Software and operations',
    body: 'We build and support the systems businesses rely on, from applications and integrations to networks and day-to-day IT.',
  },
  {
    title: 'Security and continuity',
    body: 'Security, cloud, data, and managed support sit with the same team that implements the system, so it stays in service after launch.',
  },
  {
    title: 'Our own products',
    body: 'Alongside client work, we develop and support proprietary platforms, including Koddly and Stiz.',
  },
  {
    title: 'Working worldwide',
    body: 'We partner with businesses wherever they operate and keep technology delivered and running.',
  },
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
                A global technology company.
              </h2>
            </div>
            <div className="lg:col-span-5 lg:pt-10">
              <p className="text-ink/60 text-lg leading-relaxed">
                {company.legalName} designs, delivers, and supports software,
                infrastructure, and IT services.
              </p>
            </div>
          </div>
        </div>
      </section>

      <figure className="w-full">
        <div className="h-[56vh] min-h-[340px] sm:h-[64vh] lg:h-[78vh] w-full overflow-hidden bg-mist">
          <SiteImage
            src="/images/kampala-street.jpg"
            alt="A real photograph of Kampala city, Uganda"
            className="object-[center_42%]"
          />
        </div>
        <figcaption className="max-w-page mx-auto px-5 sm:px-8 pt-3 text-xs text-ink/40">
          Kampala, Uganda. Photo:{' '}
          <a
            href="https://commons.wikimedia.org/wiki/File:View_of_Kampala_city_1.jpg"
            className="underline underline-offset-2 hover:text-ink/70"
            target="_blank"
            rel="noreferrer"
          >
            Dr. S-mon
          </a>
          ,{' '}
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            className="underline underline-offset-2 hover:text-ink/70"
            target="_blank"
            rel="noreferrer"
          >
            CC BY 4.0
          </a>
          , via Wikimedia Commons.
        </figcaption>
      </figure>

      <section className="py-20 sm:py-28">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-7">
              <h2 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-ink leading-snug text-balance">
                We put technology into operation, then keep it there.
              </h2>
              <div className="mt-8 space-y-5 text-ink/65 text-lg leading-relaxed">
                <p>
                  QbiLabs works across software, integration, security, cloud,
                  infrastructure, consultancy, and support. The work can be a
                  project, a managed service, or people embedded with a
                  client&apos;s own team.
                </p>
                <p>
                  We also build proprietary products. Koddly and Stiz are part
                  of that product work, developed and supported by the same
                  company.
                </p>
              </div>
            </div>
            <div className="lg:col-span-4 lg:col-start-9">
              <div className="photo-frame aspect-[4/5] mb-8 rounded-[1.6rem]">
                <SiteImage
                  src="/images/about-team.jpg"
                  alt="The QbiLabs team standing together in an office"
                />
              </div>
              <p className="text-sm text-ink/45">{company.location}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28 bg-mist/70 border-y border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <h2 className="font-display font-semibold text-display-md text-ink mb-3 text-balance">
            What we stand for.
          </h2>
          <p className="text-ink/55 text-lg max-w-xl mb-12">
            Practical technology, delivered and supported.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-10">
            {points.map((item) => (
              <div key={item.title} className="border-t border-rule pt-6">
                <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="mt-3 text-ink/60 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 sm:pb-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="border-t border-rule pt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-semibold text-ink">
                Work with QbiLabs
              </h2>
              <p className="mt-2 text-ink/55">Services, products, partnerships, or careers.</p>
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
