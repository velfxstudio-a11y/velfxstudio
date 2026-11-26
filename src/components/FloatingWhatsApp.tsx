import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ServiceItem, WHATSAPP_BASE_URL, buildBriefWhatsAppUrl } from '../data/studioData';

interface FloatingWhatsAppProps {
  briefItems: ServiceItem[];
}

export function FloatingWhatsApp({ briefItems }: FloatingWhatsAppProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const pricesEl = document.getElementById('prices');
      const threshold = pricesEl ? pricesEl.offsetTop - window.innerHeight * 0.6 : 420;
      setVisible(window.scrollY > threshold);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const href =
    briefItems.length > 0 ? buildBriefWhatsAppUrl(briefItems) : WHATSAPP_BASE_URL;

  const label =
    briefItems.length > 0 ? `Book brief (${briefItems.length})` : 'WhatsApp';

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed right-4 bottom-4 z-20 inline-flex min-h-[44px] items-center gap-1.5 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-[#0F1013] shadow-lg transition-opacity duration-200 hover:bg-neutral-200 whitespace-nowrap ${
        visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
    </a>
  );
}
