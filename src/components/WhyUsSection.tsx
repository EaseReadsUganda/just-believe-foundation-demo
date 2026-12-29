import { useState } from 'react';
import { ArrowUpRight, Building2, ChevronDown, Handshake, UsersRound } from 'lucide-react';
import {
  FOUNDATION,
  PARTNER_CARDS,
  buildWhatsAppUrl,
  type PartnerCardItem,
} from '../data/foundationData';

const PARTNER_WHATSAPP = buildWhatsAppUrl(
  FOUNDATION.inquiries.whatsappBase,
  'Hello Just Believe Foundation, I would like to inquire about becoming a partner or sponsor.'
);

function PartnerIcon({ type }: { type: PartnerCardItem['iconType'] }) {
  const iconClass = 'w-5 h-5 text-[#045604] stroke-[1.9]';
  if (type === 'bank') return <Building2 className={iconClass} aria-hidden="true" />;
  if (type === 'credit') return <Handshake className={iconClass} aria-hidden="true" />;
  return <UsersRound className={iconClass} aria-hidden="true" />;
}

export function WhyUsSection() {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="partners" className="max-w-[1220px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="bg-[#F5EAE8] rounded-[28px] sm:rounded-[34px] px-5 sm:px-10 lg:px-14 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-bold text-[#045604] text-[clamp(2rem,3.8vw,3.2rem)] leading-[1.07] tracking-[-0.03em] text-balance">
              Backed by partners
              <br />
              who stand with us.
            </h2>

            <p className="mt-5 text-[#495749] text-[15.5px] sm:text-[16.5px] leading-[1.68] max-w-[420px]">
              Community relief in Bwaise-Kawempe grows stronger when local volunteers and
              institutional sponsors come together. Our work is supported by partners including
              Pearl Bank and MARU Credit.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <a
                href={PARTNER_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-[#045604] hover:bg-[#034203] active:scale-[0.98] text-white font-display font-semibold text-[14.5px] pl-6 pr-2 py-2 min-h-[48px] rounded-full inline-flex items-center gap-3.5 transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045604] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5EAE8]"
              >
                <span>Partner With Us</span>
                <span className="w-9 h-9 rounded-full bg-[#E5FF00] text-[#045604] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
                </span>
              </a>
            </div>
          </div>

          {/* Right Staggered Pastel Cards */}
          <div className="lg:col-span-7 flex flex-col gap-4 sm:gap-5">
            {PARTNER_CARDS.map((card) => {
              const isExpanded = expandedId === card.id;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : card.id)}
                  aria-expanded={isExpanded}
                  style={{ backgroundColor: card.bgColor }}
                  className={`w-full lg:max-w-[420px] ${card.offsetClass} text-left rounded-[16px] sm:rounded-[18px] p-5 sm:p-6 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045604]`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-9 h-9 rounded-xl bg-[#045604]/8 flex items-center justify-center shrink-0">
                      <PartnerIcon type={card.iconType} />
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-[#045604]/65 mt-1 shrink-0 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="mt-3.5 font-display font-bold text-[#143014] text-[17px] sm:text-[18px] tracking-[-0.015em]">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-[#304730] text-[13.5px] sm:text-[14.5px] leading-[1.55]">
                    {card.description}
                  </p>

                  {isExpanded && (
                    <div className="mt-4 pt-3.5 border-t border-[#045604]/15 space-y-1.5">
                      <p className="font-display font-bold text-[13px] text-[#045604]">
                        {card.detailHeading}
                      </p>
                      <p className="text-[13px] text-[#284028] leading-[1.55]">{card.detailText}</p>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
