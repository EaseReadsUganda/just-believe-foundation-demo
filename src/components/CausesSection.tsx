import { useRef } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  HeartHandshake,
  Package,
  Users,
} from 'lucide-react';
import {
  RELIEF_PROGRAMS,
  type ProgramCategory,
} from '../data/foundationData';
import { ResilientImage } from './ResilientImage';

interface CausesSectionProps {
  selectedCategory: ProgramCategory | 'All';
  onSelectCategory: (category: ProgramCategory | 'All') => void;
}

const CATEGORIES: Array<ProgramCategory | 'All'> = ['All', 'Outreach', 'Relief', 'Community'];

function ProgramIcon({ category }: { category: ProgramCategory }) {
  const iconClass = 'w-4 h-4 text-white stroke-[2.1]';
  if (category === 'Outreach') return <HeartHandshake className={iconClass} aria-hidden="true" />;
  if (category === 'Relief') return <Package className={iconClass} aria-hidden="true" />;
  return <Users className={iconClass} aria-hidden="true" />;
}

export function CausesSection({
  selectedCategory,
  onSelectCategory,
}: CausesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const filteredPrograms =
    selectedCategory === 'All'
      ? RELIEF_PROGRAMS
      : RELIEF_PROGRAMS.filter((program) => program.category === selectedCategory);

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.min(el.clientWidth * 0.8, 380);
    el.scrollBy({
      left: direction === 'next' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section
      id="programs"
      className="max-w-[1160px] mx-auto px-4 sm:px-8 pt-10 sm:pt-16 pb-16 sm:pb-24"
    >
      {/* Header Row with Signature Left/Right Circular Arrow Controls */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="min-w-0">
          <h2 className="font-display font-bold text-[#045604] text-[clamp(1.95rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.03em] text-balance">
            Programs &amp; relief packages
          </h2>

          {/* Functional Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter programs by type"
            className="mt-5 inline-flex items-center gap-1 p-1 rounded-full bg-[#EAF2E6] border border-[#DAE6D5] overflow-x-auto max-w-full no-scrollbar"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`px-4 py-2 min-h-[38px] rounded-full text-[13.5px] font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045604] ${
                    isActive
                      ? 'bg-[#045604] text-white shadow-xs'
                      : 'text-[#395139] hover:text-[#045604]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Carousel Prev / Next Arrows */}
        <div className="flex items-center gap-3 self-start md:self-auto shrink-0">
          <button
            type="button"
            onClick={() => scrollCarousel('prev')}
            aria-label="Scroll programs left"
            className="w-11 h-11 rounded-full bg-white border border-[#CFDDCF] hover:border-[#045604] text-[#045604] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045604]"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollCarousel('next')}
            aria-label="Scroll programs right"
            className="w-11 h-11 rounded-full bg-[#045604] hover:bg-[#034203] text-white flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045604] focus-visible:ring-offset-2"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Carousel of Relief Program Cards (No invented totals or pricing) */}
      <div
        ref={trackRef}
        className="mt-9 flex gap-5 sm:gap-6 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-3 -mx-1 px-1"
      >
        {filteredPrograms.map((program) => (
          <article
            key={program.id}
            className="snap-start shrink-0 w-[82vw] max-w-[340px] sm:w-[356px] sm:max-w-none bg-white rounded-[24px] border border-[#E2EBE0] overflow-hidden flex flex-col justify-between shadow-[0_8px_24px_rgba(4,86,4,0.04)] hover:shadow-[0_14px_34px_rgba(4,86,4,0.08)] transition-shadow duration-200"
          >
            <div>
              {/* Rounded Photo with Colored Top-Right Icon Circle */}
              <div className="p-3 pb-0">
                <div className="relative rounded-[18px] overflow-hidden aspect-[4/3]">
                  <ResilientImage
                    src={program.image}
                    alt={program.alt}
                    fallbackTitle={program.title}
                    className="w-full h-full object-cover object-center"
                  />
                  <span
                    style={{ backgroundColor: program.badgeBg }}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md ring-2 ring-white/85"
                    title={program.category}
                  >
                    <ProgramIcon category={program.category} />
                  </span>
                </div>
              </div>

              {/* Clean Unboxed Metadata & Editorial Title */}
              <div className="px-5 pt-4 pb-5">
                <div className="flex items-center gap-2 text-[12.5px] font-medium text-[#556B55]">
                  <span>{program.category}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span className="truncate">{program.area}</span>
                </div>

                <h3 className="mt-1.5 font-display font-bold text-[#0F2C0F] text-[19px] leading-snug tracking-[-0.015em]">
                  {program.title}
                </h3>

                <p className="mt-2 text-[#4B5E4B] text-[14px] leading-[1.58]">
                  {program.summary}
                </p>
              </div>
            </div>

            {/* Direct Action Footer */}
            <div className="px-5 pb-5 pt-2 border-t border-[#F0F5EE] flex items-center justify-between gap-3">
              <span className="text-[12.5px] font-medium text-[#5C705C]">
                Direct community relief
              </span>
              <a
                href={program.ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 min-h-[40px] rounded-full bg-[#045604] hover:bg-[#034203] text-white font-display font-semibold text-[13px] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045604] focus-visible:ring-offset-1"
              >
                <span>{program.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 text-[#E5FF00]" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
