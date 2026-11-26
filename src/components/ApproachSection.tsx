import { ArrowUpRight } from 'lucide-react';
import { ServiceCategoryId } from '../data/studioData';

interface ApproachSectionProps {
  onJumpToCategory: (categoryId: ServiceCategoryId) => void;
}

const PILLARS: {
  number: string;
  title: string;
  category: ServiceCategoryId;
  description: string;
  deliverables: string;
}[] = [
  {
    number: '01.',
    title: 'Web Architecture',
    category: 'web',
    description:
      'From focused 1–5 page starter sites to multi-page CMS platforms, online stores with booking systems, and tailored web applications built for clarity and speed.',
    deliverables: 'Landing pages · Business CMS · E-commerce & Booking · Custom Apps',
  },
  {
    number: '02.',
    title: 'Video Editing & Color',
    category: 'video',
    description:
      'Studio color grading, crisp under-1-minute social cuts, long-form YouTube pacing, corporate brand films, and dedicated junior to senior editor day rates.',
    deliverables: 'Color grading · Social clips · YouTube · Brand & Commercial films',
  },
  {
    number: '03.',
    title: 'Graphic & Brand Systems',
    category: 'gfx',
    description:
      'Ad-ready campaign visuals, monthly social media retainers, logo marks across three clear tiers, company profiles, and print-ready business card layouts.',
    deliverables: 'Social posts · Monthly retainers · Logos · Company profiles',
  },
];

export function ApproachSection({ onJumpToCategory }: ApproachSectionProps) {
  const handleSelect = (category: ServiceCategoryId) => {
    onJumpToCategory(category);
    const el = document.getElementById('prices');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="approach" className="mx-auto max-w-6xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="border-t border-white/10 pt-12">
        <div className="max-w-2xl">
          <h2 className="text-balance text-3xl font-medium tracking-tight text-white sm:text-4xl">
            Three disciplines under one studio roof.
          </h2>
          <p className="mt-3 text-base text-[#A5A8B0]">
            Every visual touchpoint stays aligned when your brand identity, film edit and website
            are crafted together.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="flex flex-col justify-between border-t border-white/10 pt-6"
            >
              <div>
                <span className="font-mono text-sm text-[#A5A8B0]">{pillar.number}</span>
                <h3 className="mt-2 text-xl font-medium text-white">{pillar.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-[#A5A8B0]">
                  {pillar.description}
                </p>
              </div>

              <div className="mt-6 pt-4">
                <p className="text-xs text-[#A5A8B0]">{pillar.deliverables}</p>
                <button
                  type="button"
                  onClick={() => handleSelect(pillar.category)}
                  className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-white transition-colors hover:text-[#4ADE80]"
                >
                  <span>See {pillar.title.toLowerCase()} rates</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
