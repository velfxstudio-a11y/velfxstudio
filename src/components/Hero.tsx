import { useState } from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  ServiceCategoryId,
  WHATSAPP_BASE_URL,
  formatLkr,
} from '../data/studioData';

interface HeroProps {
  onSelectCategory: (categoryId: ServiceCategoryId) => void;
}

const STUDIO_FACTS = [
  { label: 'Location', value: 'Sri Lanka' },
  { label: 'Disciplines', value: 'Graphics · Video · Web' },
  { label: 'Client Rating', value: '5.0 / 5.0 on Google' },
  { label: 'Booking', value: 'Direct via WhatsApp' },
];

export function Hero({ onSelectCategory }: HeroProps) {
  const [previewId, setPreviewId] = useState<ServiceCategoryId>('web');

  const activeCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === previewId) ?? SERVICE_CATEGORIES[0];

  const allItems = activeCategory.groups.flatMap((g) => g.items);
  const lowestPrice = Math.min(...allItems.map((i) => i.price));
  const featuredItems = allItems.slice(0, 3);

  const handleExploreRates = () => {
    onSelectCategory(previewId);
    const pricesEl = document.getElementById('prices');
    if (pricesEl) {
      pricesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-5 pt-12 pb-16 sm:px-8 lg:pt-20 lg:pb-20">
      <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left column: Typographic hero proposition */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="mb-6 flex items-center gap-3 text-sm text-[#A5A8B0]">
              <span>VELFX Studio</span>
              <span aria-hidden="true">·</span>
              <span>Sri Lanka</span>
            </div>

            <h1 className="max-w-xl text-balance text-4xl font-medium leading-[1.04] tracking-tight text-white sm:text-5xl lg:text-[64px]">
              One frame that feels like your brand.
            </h1>

            <p className="mt-6 max-w-[42ch] text-base leading-relaxed text-[#A5A8B0] sm:text-lg">
              VELFX Studio is a luxury visual studio in Sri Lanka. We design graphics, edit video
              and build websites.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href={WHATSAPP_BASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-medium text-[#0F1013] transition-colors duration-150 hover:bg-neutral-200 whitespace-nowrap shrink-0"
            >
              <span>Book on WhatsApp</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#prices"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/15 bg-[#18191D] px-6 py-3 text-base font-medium text-white transition-colors duration-150 hover:border-white/30 hover:bg-[#1E1F24] whitespace-nowrap shrink-0"
            >
              <span>See prices</span>
              <ArrowDownRight className="h-4 w-4 text-[#A5A8B0]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Right column: Architectural Studio Frame & Interactive Discipline Preview */}
        <div className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#16171B] p-6 sm:p-7">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <img
                  src="/velfx-logo.png"
                  alt="VX studio emblem"
                  className="h-10 w-auto object-contain"
                />
                <span className="text-xs font-medium text-[#A5A8B0]">
                  Studio Rate Preview
                </span>
              </div>

              {/* Discipline switcher */}
              <div
                role="tablist"
                aria-label="Preview studio disciplines"
                className="mt-5 grid grid-cols-3 gap-1 rounded-xl bg-[#0F1013] p-1 border border-white/5"
              >
                {SERVICE_CATEGORIES.map((category) => {
                  const selected = category.id === previewId;
                  return (
                    <button
                      key={category.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setPreviewId(category.id)}
                      className={`min-h-[40px] rounded-lg px-2 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap truncate ${
                        selected
                          ? 'bg-white text-[#0F1013]'
                          : 'text-[#A5A8B0] hover:text-white'
                      }`}
                    >
                      {category.shortLabel}
                    </button>
                  );
                })}
              </div>

              {/* Selected discipline overview */}
              <div className="mt-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="text-xl font-medium text-white">{activeCategory.label}</h2>
                  <span className="font-mono text-sm font-medium tabular-nums text-[#4ADE80]">
                    From {formatLkr(lowestPrice)}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#A5A8B0]">
                  {activeCategory.summary}
                </p>

                {/* Sample deliverable lines separated by hairlines */}
                <ul className="mt-5 divide-y divide-white/10 border-y border-white/10">
                  {featuredItems.map((item) => (
                    <li
                      key={item.id}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <span className="text-[#F4F4F6] truncate">{item.name}</span>
                      <span className="font-mono text-sm tabular-nums text-[#A5A8B0] whitespace-nowrap shrink-0">
                        {formatLkr(item.price)}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 pt-1">
              <span className="text-xs text-[#A5A8B0]">{activeCategory.turnaroundNote}</span>
              <button
                type="button"
                onClick={handleExploreRates}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#4ADE80] whitespace-nowrap shrink-0"
              >
                <span>View all {activeCategory.label.toLowerCase()}</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column summary strip below hero split */}
      <div className="mt-12 grid grid-cols-2 gap-6 border-y border-white/10 py-6 md:grid-cols-4">
        {STUDIO_FACTS.map((fact) => (
          <div key={fact.label} className="flex flex-col gap-1">
            <span className="text-xs text-[#A5A8B0]">{fact.label}</span>
            <span className="text-sm font-medium text-[#F4F4F6] sm:text-base">{fact.value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
