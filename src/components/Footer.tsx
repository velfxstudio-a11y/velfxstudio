import { FACEBOOK_URL, GOOGLE_REVIEWS_URL, WHATSAPP_BASE_URL } from '../data/studioData';

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-5 pt-6 pb-16 sm:px-8">
      <div className="flex flex-col gap-6 border-t border-white/10 pt-8 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3 text-sm text-[#A5A8B0]">
          <img src="/velfx-logo.png" alt="VELFX Studio" className="h-5 w-auto object-contain" />
          <span>© VELFX Studio · Sri Lanka</span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-sm text-[#A5A8B0]">
          <a href="#prices" className="transition-colors hover:text-white">
            Services
          </a>
          <a href="#reviews" className="transition-colors hover:text-white">
            Reviews
          </a>
          <a
            href={WHATSAPP_BASE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            WhatsApp
          </a>
          <a
            href={GOOGLE_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Google
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-white"
          >
            Facebook
          </a>
        </div>
      </div>
    </footer>
  );
}
