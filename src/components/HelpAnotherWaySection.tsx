import { ArrowUpRight } from 'lucide-react';
import { SUPPORT_ACTIONS } from '../data/foundationData';
import { ResilientImage } from './ResilientImage';

export function HelpAnotherWaySection() {
  return (
    <section
      id="volunteer"
      className="max-w-[1160px] mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-12 sm:pb-16"
    >
      <div className="max-w-[680px]">
        <h2 className="font-display font-bold text-[#045604] text-[clamp(1.95rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.03em] text-balance">
          Volunteer &amp; support our work
        </h2>
        <p className="mt-3.5 text-[#495B49] text-[15.5px] sm:text-[16.5px] leading-[1.65]">
          Give directly toward community relief packages, volunteer on the ground in
          Bwaise-Kawempe, or reach our team on WhatsApp to partner for the next Just Believe Day.
        </p>
      </div>

      {/* 3 Portrait Action Cards wired directly to Donations & Inquiries WhatsApp */}
      <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {SUPPORT_ACTIONS.map((action) => (
          <a
            key={action.id}
            href={action.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative rounded-[22px] overflow-hidden aspect-[3/4] w-full text-left shadow-[0_12px_32px_rgba(4,86,4,0.08)] block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045604] focus-visible:ring-offset-2"
          >
            <ResilientImage
              src={action.image}
              alt={action.alt}
              fallbackTitle={action.title}
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.04]"
            />

            {/* Measured Bottom Scrim */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/22 to-black/5 transition-opacity duration-200" />

            {/* Top-Right Translucent Circular Arrow */}
            <span
              aria-hidden="true"
              className="absolute top-4 right-4 w-11 h-11 rounded-full bg-white/30 backdrop-blur-md border border-white/35 text-white flex items-center justify-center transition-all duration-200 group-hover:bg-[#E5FF00] group-hover:text-[#045604] group-hover:border-[#E5FF00]"
            >
              <ArrowUpRight className="w-5 h-5 stroke-[2]" />
            </span>

            {/* Bottom Content */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
              <p className="text-[12px] font-medium text-[#E5FF00] mb-1">{action.channelNote}</p>
              <h3 className="font-display font-bold text-white text-[20px] sm:text-[22px] tracking-[-0.015em]">
                {action.title}
              </h3>
              <p className="mt-1.5 text-white/85 text-[13.5px] leading-[1.45]">
                {action.subtitle}
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
