import { useState, FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import {
  FACEBOOK_URL,
  GOOGLE_REVIEWS_URL,
  WHATSAPP_BASE_URL,
  buildCustomInquiryUrl,
} from '../data/studioData';

const DISCIPLINES = [
  'Website design & development',
  'Video editing & color grading',
  'Graphic design & branding',
  'Multi-discipline package',
];

export function ContactSection() {
  const [name, setName] = useState('');
  const [discipline, setDiscipline] = useState(DISCIPLINES[0]);
  const [details, setDetails] = useState('');
  const [errors, setErrors] = useState<{ name?: string; details?: string }>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; details?: string } = {};

    if (!name.trim()) {
      nextErrors.name = 'Please enter your name or brand.';
    }
    if (details.trim().length < 8) {
      nextErrors.details = 'Please describe your project in at least a few words.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmittedUrl(buildCustomInquiryUrl(name, discipline, details));
  };

  const handleReset = () => {
    setName('');
    setDiscipline(DISCIPLINES[0]);
    setDetails('');
    setErrors({});
    setSubmittedUrl(null);
  };

  return (
    <section id="contact" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="border-t border-white/10 pt-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Direct channels */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <h2 className="text-balance text-3xl font-medium tracking-tight text-white sm:text-4xl">
                Contact us
              </h2>
              <p className="mt-3 max-w-[40ch] text-base leading-relaxed text-[#A5A8B0]">
                Tell us what you need and we will reply directly on WhatsApp.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                <a
                  href={WHATSAPP_BASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-between rounded-xl bg-white px-5 py-3 text-base font-medium text-[#0F1013] transition-colors hover:bg-neutral-200"
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                  <a
                    href={GOOGLE_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-between rounded-xl border border-white/15 bg-[#16171B] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-[#1E1F24]"
                  >
                    <span>Google reviews</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A5A8B0]" aria-hidden="true" />
                  </a>

                  <a
                    href={GOOGLE_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-between rounded-xl border border-white/15 bg-[#16171B] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-[#1E1F24]"
                  >
                    <span>Write a review</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A5A8B0]" aria-hidden="true" />
                  </a>

                  <a
                    href={FACEBOOK_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-between rounded-xl border border-white/15 bg-[#16171B] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-[#1E1F24] sm:col-span-2 lg:col-span-1"
                  >
                    <span>Facebook</span>
                    <ArrowUpRight className="h-4 w-4 text-[#A5A8B0]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: Validated Project Brief Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-[#16171B] p-6 sm:p-8">
              {submittedUrl ? (
                <div className="space-y-5 py-4" role="status" aria-live="polite">
                  <div className="flex items-center gap-2.5 text-[#4ADE80]">
                    <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="text-sm font-medium">Brief prepared for WhatsApp</span>
                  </div>
                  <h3 className="text-2xl font-medium text-white">
                    Ready to send your inquiry, {name}.
                  </h3>
                  <p className="text-sm leading-relaxed text-[#A5A8B0]">
                    Tap below to open WhatsApp with your formatted project details pre-filled.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-[#0F1013] transition-colors hover:bg-neutral-200 whitespace-nowrap"
                    >
                      <span>Continue to WhatsApp</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-[#A5A8B0] transition-colors hover:border-white/30 hover:text-white whitespace-nowrap"
                    >
                      Edit inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-xl font-medium text-white">Prepare a project inquiry</h3>
                    <p className="mt-1 text-sm text-[#A5A8B0]">
                      Format your project scope and open a pre-filled WhatsApp chat.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#A5A8B0]">
                        Name or brand
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => {
                          setName(e.target.value);
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Your name or business"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0F1013] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A5A8B0]/50 focus:border-white/40"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-discipline"
                        className="block text-xs font-medium text-[#A5A8B0]"
                      >
                        Service focus
                      </label>
                      <select
                        id="contact-discipline"
                        value={discipline}
                        onChange={(e) => setDiscipline(e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0F1013] px-3.5 py-2.5 text-sm text-white focus:border-white/40"
                      >
                        {DISCIPLINES.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-details" className="block text-xs font-medium text-[#A5A8B0]">
                      Project details
                    </label>
                    <textarea
                      id="contact-details"
                      rows={4}
                      value={details}
                      onChange={(e) => {
                        setDetails(e.target.value);
                        if (errors.details) setErrors((prev) => ({ ...prev, details: undefined }));
                      }}
                      placeholder="What are we creating, target launch window, or links to references"
                      aria-invalid={Boolean(errors.details)}
                      className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0F1013] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A5A8B0]/50 focus:border-white/40"
                    />
                    {errors.details && (
                      <p className="mt-1.5 text-xs text-red-400">{errors.details}</p>
                    )}
                  </div>

                  <div className="flex items-center justify-end">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-white px-6 py-2.5 text-sm font-medium text-[#0F1013] transition-colors hover:bg-neutral-200 whitespace-nowrap"
                    >
                      Prepare WhatsApp brief
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
