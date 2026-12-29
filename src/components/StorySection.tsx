import { ArrowUpRight } from 'lucide-react';
import { FOUNDATION, IMAGES, buildWhatsAppUrl } from '../data/foundationData';
import { ResilientImage } from './ResilientImage';

const DONATE_WHATSAPP = buildWhatsAppUrl(
  FOUNDATION.donations.whatsappBase,
  'Hello Just Believe Foundation, I would like to support your mission in Bwaise-Kawempe.'
);

export function StorySection() {
  return (
    <section
      id="mission"
      className="max-w-[1160px] mx-auto px-4 sm:px-8 pt-20 sm:pt-28 pb-16 sm:pb-24"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        {/* Left Portrait Photo with Factual Community Overlay */}
        <div className="lg:col-span-6">
          <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden aspect-[4/4.45] w-full shadow-[0_18px_48px_rgba(4,86,4,0.08)]">
            <ResilientImage
              src={IMAGES.storyMeal}
              alt="Community volunteers preparing and sharing food baskets across a sunlit table"
              fallbackTitle="Just Believe Day Community Relief"
              className="w-full h-full object-cover object-center"
            />

            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 bg-gradient-to-t from-black/70 via-black/25 to-transparent">
              <div className="rounded-[18px] bg-black/55 backdrop-blur-md border border-white/15 px-5 py-4 text-white">
                <p className="text-[14px] sm:text-[15px] leading-[1.55] text-white/95">
                  Through Just Believe Day, our community relief efforts in Bwaise-Kawempe have
                  supported 1,000+ families with direct household care.
                </p>
                <p className="mt-2.5 text-[12.5px] font-medium text-white/80">
                  {FOUNDATION.name} &middot; {FOUNDATION.shortLocation}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Mission Copy & Direct Donate CTA */}
        <div className="lg:col-span-6 lg:pl-2">
          <h2 className="font-display font-bold text-[#045604] text-[clamp(2.1rem,4.1vw,3.5rem)] leading-[1.06] tracking-[-0.03em] text-balance">
            Rooted in Bwaise-Kawempe. Driven by belief.
          </h2>

          <div className="mt-6 space-y-4 text-[#435543] text-[15.5px] sm:text-[17px] leading-[1.7] max-w-[540px]">
            <p>
              Founded by {FOUNDATION.founder}, {FOUNDATION.name} is dedicated to standing with
              families across {FOUNDATION.location}. Our flagship {FOUNDATION.flagshipEvent}{' '}
              outreach has supported {FOUNDATION.impactFigure} families with practical relief
              packages delivered directly within the neighborhood.
            </p>
            <p>
              Alongside local volunteers and committed partners including Pearl Bank and MARU
              Credit, we organize accessible community support designed around dignity, direct
              distribution, and lasting solidarity.
            </p>
          </div>

          <div className="mt-8 sm:mt-10">
            <a
              href={DONATE_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-[#045604] hover:bg-[#034203] active:scale-[0.98] text-white font-display font-semibold text-[15px] pl-6 pr-2 py-2 min-h-[52px] rounded-full inline-flex items-center gap-4 transition-all duration-150 shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045604] focus-visible:ring-offset-2"
            >
              <span>Support Our Mission</span>
              <span className="w-10 h-10 rounded-full bg-[#E5FF00] text-[#045604] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowUpRight className="w-5 h-5 stroke-[2.25]" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
