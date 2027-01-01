import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { SiteImage } from '@/components/SiteImage';
import { KoddlyLogo } from '@/components/KoddlyLogo';
import { company, engagement, landingStats, services } from '@/data/company';
import { scrollTo } from '@/lib/scroll';

const stories = [
  {
    label: 'Services',
    title: 'IT systems that stay in service',
    body: 'Software, integration, security, cloud, infrastructure, consultancy, training, and managed support.',
    image: '/images/story-services.jpg',
    alt: 'A senior technician and a younger engineer installing network hardware',
    target: 'services',
  },
  {
    label: 'Products',
    title: 'Koddly and Stiz',
    body: 'Proprietary platforms for hospitality, events, rent, and school wallets, built and supported in-house.',
    image: '/images/story-products.jpg',
    alt: 'A hotel receptionist using a tablet while an older guest waits at the desk',
    target: 'products',
  },
  {
    label: 'Partnerships',
    title: 'Work with the Kampala team',
    body: 'Project delivery, managed services, embedded specialists, or an outsourced IT function.',
    image: '/images/story-partnerships.jpg',
    alt: 'A senior businesswoman and a client shaking hands in a Kampala meeting room',
    target: 'contact',
  },
];

export function HomePage() {
  return (
    <div>
      <section data-hero className="relative overflow-hidden bg-navy text-white">
        <div className="absolute -left-16 top-24 h-40 w-40 rounded-full bg-[#0B2A5B]" aria-hidden />
        <div className="absolute right-[18%] top-10 hidden sm:block h-24 w-28 blob-b bg-[#0E3470]" aria-hidden />
        <div className="absolute right-8 bottom-28 hidden sm:block h-16 w-16 rounded-[42%] bg-[#F2C14E]" aria-hidden />
        <div className="absolute right-[28%] bottom-16 hidden sm:block h-14 w-14 rounded-full bg-[#7ED0A8]" aria-hidden />

        <div className="relative max-w-page mx-auto px-5 sm:px-8 pt-28 sm:pt-32 pb-20 lg:pb-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            <div className="lg:col-span-6 animate-fade-up">
              <p className="inline-flex items-center rounded-full bg-white/10 px-3.5 py-1.5 text-[0.78rem] font-medium text-white/85">
                IT systems, software, and technology services
              </p>
              <h1 className="mt-6 font-display font-bold text-display-xl text-white text-balance">
                Technology that keeps organisations running.
              </h1>
              <p className="mt-6 text-lg text-white/75 leading-relaxed max-w-xl">
                {company.shortName} designs, implements, integrates, and supports
                digital solutions, infrastructure, and proprietary platforms from
                Greater Kampala.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => scrollTo('contact')}
                  className="inline-flex items-center rounded-xl bg-[#C9D7F5] text-navy px-5 py-3 text-[0.95rem] font-semibold hover:bg-white transition-colors"
                >
                  Talk to us
                </button>
                <button
                  onClick={() => scrollTo('services')}
                  className="inline-flex items-center gap-2 rounded-xl px-4 py-3 text-[0.95rem] font-semibold text-white/85 hover:text-white transition-colors"
                >
                  View services <ArrowRight size={16} />
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-[340px] sm:h-[420px] lg:h-[500px] animate-fade-in">
              <div className="absolute right-[8%] top-[8%] w-[62%] h-[68%] blob-a overflow-hidden shadow-card">
                <SiteImage
                  src="/images/hero-studio.jpg"
                  alt="A mixed-age studio team working at laptops"
                  priority
                  className="object-[center_30%]"
                />
              </div>
              <div className="absolute right-0 top-0 w-[34%] h-[34%] blob-b overflow-hidden">
                <SiteImage
                  src="/images/hero-koddly.jpg"
                  alt="An older guest and a young diner scanning a table code to order"
                  className="object-[center_20%]"
                />
              </div>
              <div className="absolute left-[4%] bottom-[10%] w-[30%] aspect-square rounded-full overflow-hidden">
                <SiteImage
                  src="/images/hero-portrait.jpg"
                  alt="A woman technology manager in a Kampala office"
                  className="object-[center_25%]"
                />
              </div>
              <div className="absolute right-[6%] bottom-0 w-[38%] h-[32%] blob-c overflow-hidden">
                <SiteImage
                  src="/images/hero-stiz.jpg"
                  alt="Students paying a canteen operator with a phone"
                  className="object-[center_35%]"
                />
              </div>
            </div>
          </div>
        </div>

        <div
          className="absolute inset-x-0 bottom-0 h-16 sm:h-20 bg-white"
          style={{ borderRadius: '50% 50% 0 0 / 100% 100% 0 0' }}
          aria-hidden
        />
      </section>

      <section className="pt-8 sm:pt-10 pb-16 sm:pb-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display font-bold text-display-md text-ink text-balance">
              Simple technology solutions for organisations and the people they serve.
            </h2>
            <p className="mt-4 text-ink/60 text-lg">
              Seven service lines, each with its own work on the ground.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
            {services.map((service) => (
              <button
                key={service.n}
                onClick={() => scrollTo('services')}
                className="rounded-[1.6rem] bg-white border border-rule shadow-card p-6 text-left hover:border-accent/40 transition-colors"
              >
                <p className="font-display text-sm font-medium text-navy/40 tabular-nums">{service.n}</p>
                <h3 className="mt-2 font-display text-xl font-bold text-ink">{service.title}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/65">{service.body}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-accent font-semibold text-[0.92rem]">
                  See the work <ArrowRight size={16} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-skyband py-16 sm:py-20">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <h2 className="text-center font-display font-bold text-display-md text-ink text-balance">
            Built for organisations that need technology{' '}
            <span className="text-accent">delivered and kept running</span>
          </h2>
          <p className="mt-4 text-center text-ink/60 max-w-2xl mx-auto">
            From a first system to day-to-day operations, the same company designs,
            implements, and supports the work.
          </p>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4">
            {landingStats.map((stat) => (
              <div key={stat.value} className="rounded-2xl bg-white px-6 py-7 shadow-card">
                <p className="font-display text-3xl font-bold text-navy">{stat.value}</p>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <article className="rounded-[1.8rem] overflow-hidden bg-navy text-white min-h-[420px] relative">
              <SiteImage
                src="/images/koddly-restaurant.jpg"
                alt="Guests ordering from phones at a restaurant"
                className="absolute inset-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 to-navy/20" aria-hidden />
              <div className="relative p-8 sm:p-10 flex flex-col h-full min-h-[420px] justify-end">
                <div className="flex items-center gap-3">
                  <KoddlyLogo size={36} />
                  <p className="text-sm font-semibold uppercase tracking-section text-white/70">Koddly</p>
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold">QR ordering, ticketing, and rent.</h3>
                <p className="mt-3 text-white/80 max-w-md">
                  Contactless menus for restaurants and hotels, event check-in, and rent collection.
                </p>
                <button
                  onClick={() => scrollTo('products')}
                  className="mt-6 inline-flex items-center gap-2 self-start rounded-xl bg-white text-navy px-4 py-2.5 text-sm font-semibold"
                >
                  See products <ArrowUpRight size={16} />
                </button>
              </div>
            </article>
            <article className="rounded-[1.8rem] overflow-hidden bg-deep text-white min-h-[420px] relative">
              <SiteImage
                src="/images/stiz-campus.jpg"
                alt="Students paying at a school canteen"
                className="absolute inset-0"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/75 to-navy/20" aria-hidden />
              <div className="relative p-8 sm:p-10 flex flex-col h-full min-h-[420px] justify-end">
                <p className="text-sm font-semibold uppercase tracking-section text-white/70">Stiz</p>
                <h3 className="mt-4 font-display text-3xl font-bold">A wallet for schools and students.</h3>
                <p className="mt-3 text-white/80 max-w-md">
                  Students receive funds, spend at approved vendors, and track balances with school and parent oversight.
                </p>
                <button
                  onClick={() => scrollTo('products')}
                  className="mt-6 inline-flex items-center gap-2 self-start rounded-xl bg-white text-navy px-4 py-2.5 text-sm font-semibold"
                >
                  See products <ArrowUpRight size={16} />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="rounded-[2rem] bg-navy text-white px-6 sm:px-10 py-10 sm:py-12">
            <h2 className="font-display font-bold text-display-md text-balance">
              How {company.shortName} works with you
            </h2>
            <p className="mt-3 text-white/65 max-w-xl">
              Project delivery, managed operations, people on your team, or an outsourced IT function.
            </p>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {engagement.map((item) => (
                <div key={item.title} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                  <h3 className="font-display font-semibold text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="pb-16 sm:pb-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <h2 className="font-display font-bold text-display-md text-ink text-balance">
            Where the work shows up
          </h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {stories.map((story) => (
              <article key={story.label} className="rounded-[1.6rem] overflow-hidden border border-rule bg-white shadow-card">
                <div className="aspect-[16/10]">
                  <SiteImage src={story.image} alt={story.alt} />
                </div>
                <div className="p-6">
                  <p className="text-[0.72rem] uppercase tracking-section font-semibold text-accent">{story.label}</p>
                  <h3 className="mt-2 font-display text-xl font-bold text-ink">{story.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/60">{story.body}</p>
                  <button
                    onClick={() => scrollTo(story.target)}
                    className="mt-5 inline-flex items-center gap-1.5 text-accent font-semibold text-sm"
                  >
                    Learn more <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="rounded-[2rem] bg-skyband px-6 sm:px-12 py-12 sm:py-14 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h2 className="font-display font-bold text-display-md text-ink text-balance">
                Talk to {company.shortName} about the system you need covered.
              </h2>
              <p className="mt-3 text-ink/60 max-w-xl">
                Services, products, partnerships, or training. Reach the company from Greater Kampala.
              </p>
            </div>
            <button onClick={() => scrollTo('contact')} className="btn-primary shrink-0">
              Contact us <ArrowUpRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
