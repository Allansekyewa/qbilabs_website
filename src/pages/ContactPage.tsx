import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, AlertCircle, Loader2, Mail, MapPin, Clock, Phone } from 'lucide-react';
import { supabase } from '@/lib/supabase';

const topicOptions = [
  'Partnership opportunity',
  'Product inquiry',
  'Early access request',
  'Careers',
  'Press / media',
  'Something else',
];

type Status = 'idle' | 'submitting' | 'success' | 'error';

export function ContactPage() {
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('submitting');
    setErrorMsg('');

    const form = e.currentTarget;
    const data = new FormData(form);
    const payload = {
      name: (data.get('name') as string)?.trim(),
      email: (data.get('email') as string)?.trim(),
      company: (data.get('company') as string)?.trim() || null,
      service: (data.get('service') as string) || null,
      message: (data.get('message') as string)?.trim(),
    };

    if (!payload.name || !payload.email || !payload.message) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email, and message.');
      return;
    }

    const { error } = await supabase.from('contact_submissions').insert(payload);

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong sending your message. Please try again or email us directly.');
      return;
    }

    setStatus('success');
    form.reset();
  };

  return (
    <div className="pt-28 sm:pt-32">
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
                product, or are curious about joining the team — tell us a bit
                about what you're after. We read everything and reply within a
                week.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Form + sidebar — asymmetric */}
      <section className="py-16 sm:py-24">
        <div className="max-w-page mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form */}
            <div className="lg:col-span-7">
              {status === 'success' ? (
                <div className="bg-mist border border-rule p-10 sm:p-14 text-center animate-fade-in">
                  <div className="w-14 h-14 bg-deep text-paper flex items-center justify-center mx-auto">
                    <Check size={28} />
                  </div>
                  <h2 className="mt-6 font-display text-2xl font-semibold text-ink">Message received.</h2>
                  <p className="mt-3 text-ink/70 max-w-md mx-auto">
                    Thank you for reaching out. We'll review your message and get
                    back to you within a week at the email you provided.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="mt-8 inline-flex items-center gap-2 font-medium text-deep border-b-2 border-deep pb-1 hover:text-ink hover:border-ink transition-colors"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <Field label="Name" required>
                      <input type="text" name="name" required className={inputClass} placeholder="Your name" />
                    </Field>
                    <Field label="Email" required>
                      <input type="email" name="email" required className={inputClass} placeholder="you@company.com" />
                    </Field>
                  </div>
                  <Field label="Company / Organization">
                    <input type="text" name="company" className={inputClass} placeholder="Optional" />
                  </Field>
                  <Field label="What's this about?">
                    <select name="service" className={inputClass} defaultValue="">
                      <option value="" disabled>Select a topic</option>
                      {topicOptions.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </Field>
                  <Field label="Message" required>
                    <textarea
                      name="message"
                      required
                      rows={6}
                      className={`${inputClass} resize-none`}
                      placeholder="Tell us what you're looking for — partnership, early access, a role, or just a conversation."
                    />
                  </Field>

                  {status === 'error' && (
                    <div className="flex items-start gap-3 bg-error/5 border border-error/20 p-4 text-[0.9rem] text-error">
                      <AlertCircle size={18} className="shrink-0 mt-0.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center gap-2 bg-ink text-paper px-7 py-4 font-medium hover:bg-deep transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {status === 'submitting' ? (
                      <>Sending... <Loader2 size={18} className="animate-spin" /></>
                    ) : (
                      <>Send message <ArrowUpRight size={18} /></>
                    )}
                  </button>
                </form>
              )}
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

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="font-display text-xs uppercase tracking-[0.15em] text-ink/50 font-medium">
        {label} {required && <span className="text-deep">*</span>}
      </span>
      <div className="mt-2">{children}</div>
    </label>
  );
}

const inputClass =
  'w-full bg-paper border border-rule px-4 py-3 text-ink placeholder-ink/35 focus:outline-none focus:border-deep focus:ring-1 focus:ring-deep transition-colors text-[0.95rem]';
