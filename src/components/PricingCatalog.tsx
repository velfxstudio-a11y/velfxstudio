import { useState } from 'react';
import { ArrowUpRight, Check, Plus, Trash2, Copy } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  ServiceCategoryId,
  ServiceItem,
  buildBriefWhatsAppUrl,
  buildSingleBookingUrl,
  formatLkr,
  getDiscountPercent,
} from '../data/studioData';

interface PricingCatalogProps {
  activeCategory: ServiceCategoryId;
  onSelectCategory: (categoryId: ServiceCategoryId) => void;
  briefItems: ServiceItem[];
  onToggleBriefItem: (item: ServiceItem) => void;
  onClearBrief: () => void;
}

export function PricingCatalog({
  activeCategory,
  onSelectCategory,
  briefItems,
  onToggleBriefItem,
  onClearBrief,
}: PricingCatalogProps) {
  const [clientName, setClientName] = useState('');
  const [projectNotes, setProjectNotes] = useState('');
  const [copied, setCopied] = useState(false);

  const currentCategory =
    SERVICE_CATEGORIES.find((cat) => cat.id === activeCategory) ?? SERVICE_CATEGORIES[0];

  const briefIds = new Set(briefItems.map((i) => i.id));
  const totalBriefPrice = briefItems.reduce((sum, item) => sum + item.price, 0);
  const totalBriefSavings = briefItems.reduce(
    (sum, item) =>
      sum + (item.originalPrice > item.price ? item.originalPrice - item.price : 0),
    0
  );

  const handleCopyBrief = async () => {
    const lines = [
      'VELFX Studio — Project Brief',
      ...briefItems.map((item) => `• ${item.name}: ${formatLkr(item.price)}`),
      `Estimated total: ${formatLkr(totalBriefPrice)}`,
    ];
    if (clientName.trim()) lines.push(`Name / Brand: ${clientName.trim()}`);
    if (projectNotes.trim()) lines.push(`Notes: ${projectNotes.trim()}`);

    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="prices" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-balance text-3xl font-medium tracking-tight text-white sm:text-4xl lg:text-[44px] lg:leading-[1.1]">
            Design, video and web, priced plainly.
          </h2>
          <p className="mt-3 max-w-[52ch] text-base text-[#A5A8B0]">
            Prices in Sri Lankan rupees. Tap Book to continue on WhatsApp, or add multiple
            deliverables to build a combined project brief.
          </p>
        </div>

        {/* Category segmented control */}
        <div
          role="tablist"
          aria-label="Service pricing categories"
          className="grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-[#16171B] p-1 md:w-auto md:min-w-[380px]"
        >
          {SERVICE_CATEGORIES.map((category) => {
            const isSelected = category.id === activeCategory;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onSelectCategory(category.id)}
                className={`min-h-[42px] rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-white text-[#0F1013]'
                    : 'text-[#A5A8B0] hover:text-white'
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Category groups */}
      <div className="mt-10 space-y-12">
        {currentCategory.groups.map((group) => (
          <div key={group.title} className="border-t border-white/10 pt-8">
            <div className="mb-5 flex items-baseline justify-between gap-4">
              <h3 className="text-lg font-medium text-[#F4F4F6] sm:text-xl">{group.title}</h3>
              <span className="text-xs text-[#A5A8B0]">
                {group.items.length} {group.items.length === 1 ? 'option' : 'options'}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {group.items.map((item) => {
                const discount = getDiscountPercent(item.originalPrice, item.price);
                const inBrief = briefIds.has(item.id);

                return (
                  <article
                    key={item.id}
                    className={`flex flex-col justify-between rounded-2xl border p-6 transition-colors duration-150 ${
                      inBrief
                        ? 'border-white/35 bg-[#1B1D23]'
                        : 'border-white/10 bg-[#16171B] hover:border-white/20'
                    }`}
                  >
                    <div>
                      <h4 className="text-lg font-medium text-white">{item.name}</h4>
                      <p className="mt-1 min-h-[1.4em] text-sm text-[#A5A8B0]">
                        {item.detail || '\u00A0'}
                      </p>
                    </div>

                    <div className="mt-6">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <span className="font-mono text-2xl font-medium tabular-nums text-[#4ADE80]">
                          {formatLkr(item.price)}
                        </span>
                        {item.originalPrice > item.price && (
                          <span className="font-mono text-sm tabular-nums text-[#A5A8B0] line-through">
                            {formatLkr(item.originalPrice)}
                          </span>
                        )}
                        {discount !== null && (
                          <span className="text-xs font-medium text-[#4ADE80]">
                            · {discount}% off
                          </span>
                        )}
                      </div>

                      <div className="mt-5 flex items-center gap-2.5">
                        <a
                          href={buildSingleBookingUrl(item)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-white px-4 py-2 text-sm font-medium text-[#0F1013] transition-colors duration-150 hover:bg-neutral-200 whitespace-nowrap"
                        >
                          <span>Book</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() => onToggleBriefItem(item)}
                          aria-pressed={inBrief}
                          className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-3.5 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                            inBrief
                              ? 'border-[#4ADE80]/50 bg-[#4ADE80]/10 text-[#4ADE80]'
                              : 'border-white/15 bg-transparent text-[#F4F4F6] hover:border-white/30 hover:bg-white/5'
                          }`}
                        >
                          {inBrief ? (
                            <>
                              <Check className="h-4 w-4" aria-hidden="true" />
                              <span>In brief</span>
                            </>
                          ) : (
                            <>
                              <Plus className="h-4 w-4" aria-hidden="true" />
                              <span>Add</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Multi-service Project Brief summary */}
      {briefItems.length > 0 && (
        <div
          aria-live="polite"
          className="mt-12 rounded-2xl border border-white/20 bg-[#16171B] p-6 sm:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-medium text-white">
                Selected Project Brief ({briefItems.length}{' '}
                {briefItems.length === 1 ? 'item' : 'items'})
              </h3>
              <p className="mt-1 text-sm text-[#A5A8B0]">
                Combine deliverables across web, video and graphics into a single WhatsApp message.
              </p>
            </div>

            <button
              type="button"
              onClick={onClearBrief}
              className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-xl border border-white/15 px-3.5 py-2 text-xs font-medium text-[#A5A8B0] transition-colors hover:border-white/30 hover:text-white sm:self-auto whitespace-nowrap shrink-0"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear brief</span>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ul className="divide-y divide-white/10">
                {briefItems.map((item) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-4 py-3 text-sm"
                  >
                    <div className="min-w-0">
                      <span className="block truncate font-medium text-white">{item.name}</span>
                      <span className="text-xs text-[#A5A8B0]">{item.group}</span>
                    </div>
                    <div className="flex items-center gap-4 shrink-0">
                      <span className="font-mono tabular-nums text-[#4ADE80]">
                        {formatLkr(item.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleBriefItem(item)}
                        aria-label={`Remove ${item.name} from brief`}
                        className="text-xs text-[#A5A8B0] underline-offset-4 hover:text-white hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap items-baseline justify-between gap-4 border-t border-white/10 pt-4">
                <span className="text-sm font-medium text-[#A5A8B0]">Estimated total</span>
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-2xl font-medium tabular-nums text-[#4ADE80]">
                    {formatLkr(totalBriefPrice)}
                  </span>
                  {totalBriefSavings > 0 && (
                    <span className="text-xs text-[#4ADE80]">
                      Saves {formatLkr(totalBriefSavings)}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              <div className="space-y-3">
                <div>
                  <label htmlFor="brief-name" className="block text-xs font-medium text-[#A5A8B0]">
                    Your name or brand (optional)
                  </label>
                  <input
                    id="brief-name"
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Ceylon Roast Co."
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0F1013] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A5A8B0]/50 focus:border-white/40"
                  />
                </div>
                <div>
                  <label htmlFor="brief-notes" className="block text-xs font-medium text-[#A5A8B0]">
                    Project notes (optional)
                  </label>
                  <textarea
                    id="brief-notes"
                    rows={2}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder="Timeline, references or key goals"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0F1013] px-3.5 py-2.5 text-sm text-white placeholder:text-[#A5A8B0]/50 focus:border-white/40"
                  />
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={buildBriefWhatsAppUrl(briefItems, clientName, projectNotes)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-medium text-[#0F1013] transition-colors hover:bg-neutral-200 whitespace-nowrap"
                >
                  <span>Send brief on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-white/5 whitespace-nowrap shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-[#4ADE80]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy brief</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
