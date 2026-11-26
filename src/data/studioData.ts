export type ServiceCategoryId = 'web' | 'video' | 'gfx';

export interface ServiceItem {
  id: string;
  name: string;
  detail: string;
  originalPrice: number;
  price: number;
  category: ServiceCategoryId;
  group: string;
}

export interface ServiceGroup {
  title: string;
  items: ServiceItem[];
}

export interface ServiceCategory {
  id: ServiceCategoryId;
  label: string;
  shortLabel: string;
  summary: string;
  turnaroundNote: string;
  groups: ServiceGroup[];
}

export interface ClientReview {
  id: string;
  author: string;
  rating: number;
  quote: string;
  context: string;
}

export const WHATSAPP_NUMBER = '94771954658';
export const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const GOOGLE_REVIEWS_URL = 'https://share.google/VPIwZUiNNormnVJgp';
export const FACEBOOK_URL = 'https://www.facebook.com/share/1A68M4jqZP/';

export function formatLkr(amount: number): string {
  return `LKR ${amount.toLocaleString('en-IN')}`;
}

export function getDiscountPercent(originalPrice: number, currentPrice: number): number | null {
  if (!originalPrice || originalPrice <= currentPrice) {
    return null;
  }
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

export function buildSingleBookingUrl(item: ServiceItem): string {
  const message = `Hi VELFX Studio, I would like to book: ${item.name} (${formatLkr(item.price)})`;
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export function buildBriefWhatsAppUrl(
  items: ServiceItem[],
  clientName?: string,
  notes?: string
): string {
  const total = items.reduce((sum, item) => sum + item.price, 0);
  const lines = [
    'Hi VELFX Studio, I would like to book the following scope:',
    ...items.map((item) => `- ${item.name} (${formatLkr(item.price)})`),
    `Estimated total: ${formatLkr(total)}`,
  ];

  if (clientName && clientName.trim()) {
    lines.push(`Name / Brand: ${clientName.trim()}`);
  }
  if (notes && notes.trim()) {
    lines.push(`Project notes: ${notes.trim()}`);
  }

  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildCustomInquiryUrl(
  name: string,
  discipline: string,
  details: string
): string {
  const message = [
    'Hi VELFX Studio, I have a project inquiry.',
    `Name / Brand: ${name.trim()}`,
    `Focus: ${discipline}`,
    `Details: ${details.trim()}`,
  ].join('\n');
  return `${WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'web',
    label: 'Websites',
    shortLabel: 'Websites',
    summary: 'Custom-built landing pages, multi-page brand sites, booking stores and tailored platforms.',
    turnaroundNote: 'Responsive · Fast loading · Clean handoff',
    groups: [
      {
        title: 'Websites',
        items: [
          {
            id: 'web-starter',
            name: 'Starter website',
            detail: '1–5 pages, one landing page',
            originalPrice: 30000,
            price: 25000,
            category: 'web',
            group: 'Websites',
          },
          {
            id: 'web-business',
            name: 'Business website',
            detail: 'Multi-page, custom design, CMS',
            originalPrice: 80000,
            price: 65000,
            category: 'web',
            group: 'Websites',
          },
          {
            id: 'web-ecommerce',
            name: 'E-commerce and booking',
            detail: 'Online store with a booking system',
            originalPrice: 200000,
            price: 160000,
            category: 'web',
            group: 'Websites',
          },
          {
            id: 'web-custom-app',
            name: 'Custom web app',
            detail: 'Enterprise platform',
            originalPrice: 410000,
            price: 300000,
            category: 'web',
            group: 'Websites',
          },
        ],
      },
    ],
  },
  {
    id: 'video',
    label: 'Video editing',
    shortLabel: 'Video editing',
    summary: 'Studio color grading, short-form clips, long-form YouTube cuts, brand films and dedicated editors.',
    turnaroundNote: 'Per-project rates · Studio grading · Day rates',
    groups: [
      {
        title: 'Studio editing',
        items: [
          {
            id: 'video-studio-grade',
            name: 'Color grading and studio editing',
            detail: 'Final price depends on the project',
            originalPrice: 30000,
            price: 25000,
            category: 'video',
            group: 'Studio editing',
          },
        ],
      },
      {
        title: 'Per project',
        items: [
          {
            id: 'video-social-clip',
            name: 'Social media clip',
            detail: 'Under 1 minute',
            originalPrice: 5000,
            price: 2500,
            category: 'video',
            group: 'Per project',
          },
          {
            id: 'video-youtube',
            name: 'YouTube video',
            detail: '5 to 15 minutes',
            originalPrice: 16600,
            price: 8500,
            category: 'video',
            group: 'Per project',
          },
          {
            id: 'video-corporate',
            name: 'Corporate and brand video',
            detail: 'Structured brand & campaign cut',
            originalPrice: 21000,
            price: 16000,
            category: 'video',
            group: 'Per project',
          },
          {
            id: 'video-commercial',
            name: 'High-end commercial',
            detail: 'Full commercial finishing & grading',
            originalPrice: 665000,
            price: 550000,
            category: 'video',
            group: 'Per project',
          },
        ],
      },
      {
        title: 'Day rates',
        items: [
          {
            id: 'video-junior-day',
            name: 'Junior editor',
            detail: 'Per day',
            originalPrice: 0,
            price: 15000,
            category: 'video',
            group: 'Day rates',
          },
          {
            id: 'video-mid-day',
            name: 'Mid-level editor',
            detail: 'Per day',
            originalPrice: 0,
            price: 35000,
            category: 'video',
            group: 'Day rates',
          },
          {
            id: 'video-senior-day',
            name: 'Senior editor',
            detail: 'Per day',
            originalPrice: 0,
            price: 40000,
            category: 'video',
            group: 'Day rates',
          },
        ],
      },
    ],
  },
  {
    id: 'gfx',
    label: 'Graphic design',
    shortLabel: 'Graphic design',
    summary: 'Campaign creatives, monthly social retainers, logo identity systems, company profiles and print cards.',
    turnaroundNote: 'Single deliverables · Monthly packages · Brand kits',
    groups: [
      {
        title: 'Social posts and flyers',
        items: [
          {
            id: 'gfx-basic-layout',
            name: 'Basic layout',
            detail: 'Flyer or post',
            originalPrice: 1050,
            price: 800,
            category: 'gfx',
            group: 'Social posts and flyers',
          },
          {
            id: 'gfx-ad-creative',
            name: 'Ad-ready creative',
            detail: 'Complex layouts',
            originalPrice: 5500,
            price: 5000,
            category: 'gfx',
            group: 'Social posts and flyers',
          },
        ],
      },
      {
        title: 'Monthly packages',
        items: [
          {
            id: 'gfx-8-posts',
            name: '8 posts',
            detail: 'Per month',
            originalPrice: 6000,
            price: 5500,
            category: 'gfx',
            group: 'Monthly packages',
          },
          {
            id: 'gfx-12-posts',
            name: '12 posts',
            detail: 'Per month',
            originalPrice: 13500,
            price: 12000,
            category: 'gfx',
            group: 'Monthly packages',
          },
          {
            id: 'gfx-20-30-posts',
            name: '20 to 30 posts',
            detail: 'Per month',
            originalPrice: 30500,
            price: 25000,
            category: 'gfx',
            group: 'Monthly packages',
          },
        ],
      },
      {
        title: 'Logo design',
        items: [
          {
            id: 'gfx-budget-logo',
            name: 'Budget logo',
            detail: 'Clean starter mark',
            originalPrice: 0,
            price: 5000,
            category: 'gfx',
            group: 'Logo design',
          },
          {
            id: 'gfx-pro-logo',
            name: 'Professional logo',
            detail: 'Primary mark & variations',
            originalPrice: 0,
            price: 15000,
            category: 'gfx',
            group: 'Logo design',
          },
          {
            id: 'gfx-agency-logo',
            name: 'Premium agency logo',
            detail: 'Complete visual identity direction',
            originalPrice: 0,
            price: 50000,
            category: 'gfx',
            group: 'Logo design',
          },
        ],
      },
      {
        title: 'Company and brand',
        items: [
          {
            id: 'gfx-company-profile',
            name: 'Company profile',
            detail: 'Presentation & corporate deck',
            originalPrice: 0,
            price: 22500,
            category: 'gfx',
            group: 'Company and brand',
          },
          {
            id: 'gfx-retainer',
            name: 'Designer retainer',
            detail: 'From, per month',
            originalPrice: 0,
            price: 22000,
            category: 'gfx',
            group: 'Company and brand',
          },
        ],
      },
      {
        title: 'Business cards (design only)',
        items: [
          {
            id: 'gfx-card-single',
            name: 'Single-sided',
            detail: 'Print-ready layout',
            originalPrice: 1200,
            price: 1100,
            category: 'gfx',
            group: 'Business cards (design only)',
          },
          {
            id: 'gfx-card-double',
            name: 'Double-sided',
            detail: 'Print-ready front & back layout',
            originalPrice: 2200,
            price: 2000,
            category: 'gfx',
            group: 'Business cards (design only)',
          },
          {
            id: 'gfx-card-custom',
            name: 'Custom brand design',
            detail: 'From',
            originalPrice: 0,
            price: 3500,
            category: 'gfx',
            group: 'Business cards (design only)',
          },
        ],
      },
    ],
  },
];

export const CLIENT_REVIEWS: ClientReview[] = [
  {
    id: 'mr-olives',
    author: 'Mr Olives',
    rating: 5,
    context: 'Website design & build · Google Review',
    quote:
      'We had our own website built… they are very friendly and highly trustworthy. We highly recommend them.',
  },
  {
    id: 'pss-paslu',
    author: 'PSS Paslu',
    rating: 5,
    context: 'Verified Client · Google Review',
    quote: 'Highly recommend 🔥❤️',
  },
];
