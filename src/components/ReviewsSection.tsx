import { ArrowUpRight } from 'lucide-react';
import { CLIENT_REVIEWS, GOOGLE_REVIEWS_URL } from '../data/studioData';

export function ReviewsSection() {
  return (
    <section id="reviews" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="border-t border-white/10 pt-12">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-sm font-medium text-[#FBBF24]">
              <span aria-hidden="true">★★★★★</span>
              <span>5.0 / 5.0 Verified Google Rating</span>
            </div>
            <h2 className="mt-2 text-balance text-3xl font-medium tracking-tight text-white sm:text-4xl">
              5.0 on Google
            </h2>
            <p className="mt-2 max-w-[46ch] text-base text-[#A5A8B0]">
              What clients say about working with VELFX Studio.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 bg-[#16171B] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-white/30 hover:bg-[#1E1F24] whitespace-nowrap shrink-0"
            >
              <span>Read Google reviews</span>
              <ArrowUpRight className="h-4 w-4 text-[#A5A8B0]" aria-hidden="true" />
            </a>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-white/15 px-4 py-2 text-sm font-medium text-[#A5A8B0] transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
            >
              <span>Write a review</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {CLIENT_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#16171B] p-6 sm:p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span
                    className="text-sm font-medium tracking-wide text-[#FBBF24]"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    ★★★★★ <span className="ml-1 text-xs text-[#A5A8B0]">5.0</span>
                  </span>
                  <span className="text-xs text-[#A5A8B0]">{review.context}</span>
                </div>

                <blockquote className="mt-5 text-base leading-relaxed text-[#F4F4F6] sm:text-lg">
                  “{review.quote}”
                </blockquote>
              </div>

              <footer className="mt-6 border-t border-white/10 pt-4 text-sm font-medium text-white">
                {review.author}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
