import { ArrowUpRight, MapPin } from 'lucide-react';
import { type Page } from '@/types';

const roles = [
  {
    title: 'Senior Backend Engineer',
    team: 'Platform',
    type: 'Full-time',
    location: 'On-site, hybrid possible',
    desc: "Design and build the APIs and data infrastructure behind our products. You'll own services end to end — from schema to deployment — and operate what you build.",
    skills: ['Node.js or Go', 'PostgreSQL', 'AWS or Azure', 'System design'],
  },
  {
    title: 'Mobile Engineer',
    team: 'Mobile',
    type: 'Full-time',
    location: 'On-site, hybrid possible',
    desc: "Build Android-first applications with offline-first architecture. You'll work on fintech and logistics products used by thousands across the region.",
    skills: ['Flutter or React Native', 'Offline sync', 'Android fundamentals', 'REST APIs'],
  },
  {
    title: 'Data Engineer',
    team: 'Data',
    type: 'Full-time',
    location: 'Hybrid',
    desc: 'Design and maintain ETL pipelines, data warehouses, and reporting infrastructure for our products. Turn messy real-world data into reliable business intelligence.',
    skills: ['Python', 'SQL', 'ETL / pipelines', 'dbt or similar'],
  },
  {
    title: 'Engineering Intern',
    team: 'Various',
    type: '6-month internship',
    location: 'On-site',
    desc: "For final-year students or recent graduates in computer science or equivalent. You'll pair with senior engineers on real product work from week one.",
    skills: ['Programming fundamentals', 'Git', 'Eagerness to learn', 'Curiosity'],
  },
];

const perks = [
  { title: 'Stay technical', desc: "No forced move into management. Lead from the codebase if that's where you do your best work." },
  { title: 'Real mentorship', desc: 'Every engineer is paired with a senior. Weekly code reviews, not annual performance reviews.' },
  { title: 'Conference budget', desc: 'Annual stipend for courses, certifications, or regional tech conferences.' },
  { title: 'Hardware you choose', desc: 'Tell us what you need to do your best work. We buy it.' },
  { title: 'Flexible hours', desc: 'Core hours 10am–3pm. The rest is yours to arrange around your life.' },
  { title: 'Health cover', desc: 'Medical insurance for you and your dependents from day one.' },
];

export function CareersPage({ onNavigate }: { onNavigate: (p: Page) => void }) {
  return (
    <div className="pt-28 sm:pt-32">
      {/* Header */}
      <section className="pb-16 sm:pb-20 border-b border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-7">
              <span className="font-display text-xs uppercase tracking-[0.2em] text-deep">Careers</span>
              <h1 className="mt-5 font-display font-semibold text-display-lg text-ink text-balance">
                Build products that matter, from Uganda.
              </h1>
            </div>
            <div className="lg:col-span-5 lg:pt-3">
              <p className="text-ink/70 text-lg leading-relaxed">
                We're a team of twelve looking for engineers who want to own
                products end to end. No project-manager layers, no
                ticket-factory life — you build, you ship, you operate, you're
                accountable.
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm text-ink/60">
                <MapPin size={15} className="text-deep" /> All roles based in Wakiso — Greater Kampala, Uganda
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section className="py-20 sm:py-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <h2 className="font-display font-semibold text-display-md text-ink mb-10">Open roles</h2>
          <div className="divide-y divide-rule border-y border-rule">
            {roles.map((r) => (
              <div key={r.title} className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 group">
                <div className="lg:col-span-5">
                  <h3 className="font-display text-xl font-semibold text-ink group-hover:text-deep transition-colors">{r.title}</h3>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink/55">
                    <span>{r.team}</span>
                    <span className="text-rule">·</span>
                    <span>{r.type}</span>
                  </div>
                </div>
                <div className="lg:col-span-5">
                  <p className="text-ink/70 leading-relaxed text-[0.95rem]">{r.desc}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {r.skills.map((s) => (
                      <span key={s} className="text-[0.78rem] text-ink/70 border border-rule px-2.5 py-1 bg-mist">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="lg:col-span-2 flex flex-col gap-2 lg:items-end lg:text-right">
                  <p className="text-sm text-ink/60">{r.location}</p>
                  <a
                    href="mailto:careers@qbilabs.ug"
                    className="inline-flex items-center gap-1.5 font-medium text-deep hover:text-ink transition-colors text-[0.9rem] lg:justify-end"
                  >
                    Apply <ArrowUpRight size={15} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="py-20 sm:py-24 bg-mist border-y border-rule">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <h2 className="font-display font-semibold text-display-md text-ink mb-10 text-balance">
            What working here looks like.
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-rule border border-rule">
            {perks.map((p) => (
              <div key={p.title} className="bg-paper p-7">
                <h3 className="font-display text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2.5 text-[0.95rem] text-ink/65 leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* No-role CTA */}
      <section className="py-20 sm:py-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="bg-ink text-paper p-10 sm:p-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h2 className="font-display font-semibold text-2xl sm:text-3xl text-balance">
                Don't see your role? Send us your work.
              </h2>
              <p className="mt-3 text-paper/70 text-lg max-w-lg">
                We're always interested in engineers who build things. Send a
                portfolio or GitHub link — we read every one.
              </p>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <a
                href="mailto:careers@qbilabs.ug"
                className="inline-flex items-center gap-2 bg-paper text-ink px-6 py-3.5 font-medium hover:bg-deep hover:text-paper transition-colors"
              >
                Email your portfolio <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
