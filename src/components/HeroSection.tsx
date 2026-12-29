import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Phone, Play, X } from 'lucide-react';
import {
  FOUNDATION,
  HERO_SLIDES,
  IMAGES,
  buildWhatsAppUrl,
} from '../data/foundationData';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenHighlights: () => void;
}

const NAV_LINKS = [
  { label: 'Mission', href: '#mission' },
  { label: 'Programs', href: '#programs' },
  { label: 'Partners', href: '#partners' },
  { label: 'Contact', href: '#contact' },
];

const DONATE_WHATSAPP = buildWhatsAppUrl(
  FOUNDATION.donations.whatsappBase,
  'Hello Just Believe Foundation, I would like to make a donation.'
);

const INQUIRIES_WHATSAPP = buildWhatsAppUrl(
  FOUNDATION.inquiries.whatsappBase,
  'Hello Just Believe Foundation, I have an inquiry.'
);

export function HeroSection({ onOpenHighlights }: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const currentSlide = HERO_SLIDES[activeSlide];

  return (
    <section id="top" className="w-full pt-3 sm:pt-5 px-3 sm:px-5 lg:px-6">
      <div className="max-w-[1340px] mx-auto">
        {/* Vibrant Green Hero Surface */}
        <div className="relative bg-[#00A600] rounded-[24px] sm:rounded-[32px] px-4 sm:px-10 lg:px-14 pt-5 sm:pt-7 pb-24 sm:pb-28 lg:pb-32 overflow-hidden">
          {/* Top Bar — 3-zone contract */}
          <header className="relative z-20 flex items-center justify-between gap-3 sm:gap-8">
            <a
              href="#top"
              className="font-display text-[15.5px] sm:text-[22px] lg:text-[24px] font-bold tracking-[-0.02em] text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5FF00] rounded-md"
            >
              {FOUNDATION.name}
            </a>

            <div className="hidden md:flex items-center gap-8 lg:gap-10">
              <nav aria-label="Primary navigation" className="flex items-center gap-7 lg:gap-9">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="text-[14px] lg:text-[15px] font-medium text-white/95 hover:text-[#E5FF00] transition-colors whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#E5FF00] hover:after:w-full after:transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5FF00] rounded"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <a
                href={DONATE_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#E5FF00] hover:bg-[#D8F200] active:scale-[0.98] text-[#053D05] font-display font-bold text-[14px] px-6 py-2.5 rounded-full transition-all duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#00A600]"
              >
                Donate Now
              </a>
            </div>

            {/* Mobile Controls (390px-safe sizing and 44px touch targets) */}
            <div className="flex md:hidden items-center gap-2 shrink-0">
              <a
                href={DONATE_WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#E5FF00] text-[#053D05] font-display font-bold text-xs px-3.5 min-h-[40px] inline-flex items-center justify-center rounded-full whitespace-nowrap shrink-0"
              >
                Donate
              </a>
              <button
                type="button"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-overlay"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </header>

          {/* Clean Full-Viewport Mobile Menu Overlay */}
          {mobileMenuOpen && (
            <div
              id="mobile-nav-overlay"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              className="fixed inset-0 z-50 md:hidden bg-[#045604] text-white flex flex-col justify-between p-5 overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between gap-4 pb-5 border-b border-white/15">
                  <span className="font-display font-bold text-[18px] tracking-tight text-white">
                    {FOUNDATION.name}
                  </span>
                  <button
                    type="button"
                    aria-label="Close navigation menu"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-11 h-11 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav aria-label="Mobile navigation links" className="mt-6 flex flex-col gap-2">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="font-display font-semibold text-2xl text-white hover:text-[#E5FF00] py-3 px-2 rounded-xl hover:bg-white/5 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                  <a
                    href="#volunteer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-display font-semibold text-2xl text-white hover:text-[#E5FF00] py-3 px-2 rounded-xl hover:bg-white/5 transition-colors"
                  >
                    Volunteer &amp; Donate
                  </a>
                </nav>
              </div>

              <div className="mt-8 pt-6 border-t border-white/15 space-y-3">
                <a
                  href={DONATE_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full min-h-[48px] bg-[#E5FF00] text-[#053D05] font-display font-bold text-sm px-5 py-3 rounded-full inline-flex items-center justify-center gap-2"
                >
                  <span>Donate via WhatsApp ({FOUNDATION.donations.display})</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={INQUIRIES_WHATSAPP}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[44px] bg-white/12 text-white font-display font-semibold text-xs px-3 py-2.5 rounded-full inline-flex items-center justify-center gap-1.5 text-center"
                  >
                    <span>Inquiries WhatsApp</span>
                  </a>
                  <a
                    href={FOUNDATION.inquiries.tel}
                    onClick={() => setMobileMenuOpen(false)}
                    className="min-h-[44px] bg-white/12 text-white font-display font-semibold text-xs px-3 py-2.5 rounded-full inline-flex items-center justify-center gap-1.5 text-center"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#E5FF00]" />
                    <span>Call Inquiries</span>
                  </a>
                </div>
                <p className="text-xs text-white/70 text-center pt-1">{FOUNDATION.location}</p>
              </div>
            </div>
          )}

          {/* Main Hero 2-Column Split */}
          <div className="mt-9 sm:mt-14 lg:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-9 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-6 flex flex-col justify-between min-w-0">
              <div>
                <h1 className="font-display font-bold text-white text-[clamp(2.15rem,9vw,4.5rem)] leading-[1.04] tracking-[-0.03em] text-balance break-words">
                  Just Believe.
                  <br />
                  Standing with
                  <br />
                  our community.
                </h1>

                <div className="mt-5 sm:mt-6 relative max-w-[465px]">
                  <p className="text-white/95 text-[15px] sm:text-[17px] leading-[1.58] max-w-[395px]">
                    Just Believe Foundation supports families in Bwaise-Kawempe, Kampala through
                    community-led relief and annual Just Believe Day outreach.
                  </p>

                  {/* Hand-drawn lime-yellow loop arrow pointing toward highlight preview */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 110 105"
                    fill="none"
                    className="hidden sm:block absolute -right-4 top-5 w-[92px] h-[88px] text-[#E5FF00] pointer-events-none"
                  >
                    <path
                      d="M10 16 C 36 4, 70 18, 66 44 C 63 60, 46 58, 49 45 C 52 33, 76 41, 79 84"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M66 73 L 79.5 87 L 91 71"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>

              {/* Bottom Left CTA + Community Highlights Preview */}
              <div className="mt-8 sm:mt-14 flex flex-col sm:flex-row sm:items-center justify-between gap-5 max-w-[540px]">
                <a
                  href={DONATE_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-[#045604] hover:bg-[#034203] active:scale-[0.98] text-white font-display font-semibold text-[15px] pl-6 pr-2 py-2 min-h-[52px] rounded-full inline-flex items-center gap-4 transition-all duration-150 shadow-sm whitespace-nowrap shrink-0 self-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5FF00]"
                >
                  <span>Donate Now</span>
                  <span className="w-10 h-10 rounded-full bg-[#E5FF00] text-[#045604] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="w-5 h-5 stroke-[2.25]" />
                  </span>
                </a>

                {/* Outreach Reel Preview Thumbnail */}
                <button
                  type="button"
                  onClick={onOpenHighlights}
                  aria-label="Open Just Believe Day community highlights"
                  className="group relative w-full sm:w-[216px] h-[122px] sm:h-[126px] rounded-[18px] overflow-hidden shadow-lg ring-1 ring-white/20 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5FF00]"
                >
                  <ResilientImage
                    src={IMAGES.helpSupply}
                    alt="Volunteer carrying community relief boxes during outreach"
                    fallbackTitle="Just Believe Day"
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors flex items-center justify-center">
                    <span className="w-12 h-12 rounded-full bg-white/35 backdrop-blur-md border border-white/50 flex items-center justify-center text-white transition-transform duration-200 group-hover:scale-110">
                      <Play className="w-5 h-5 fill-white ml-0.5" />
                    </span>
                  </div>
                </button>
              </div>
            </div>

            {/* Right Interactive Photo Carousel */}
            <div className="lg:col-span-6 min-w-0">
              <div className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden aspect-[4/4.35] sm:aspect-[4/4.2] max-h-[545px] w-full bg-[#034E03] shadow-[0_24px_60px_rgba(2,50,2,0.22)] group">
                <ResilientImage
                  key={currentSlide.id}
                  src={currentSlide.image}
                  alt={currentSlide.alt}
                  fallbackTitle={currentSlide.location}
                  className="w-full h-full object-cover object-center transition-opacity duration-500"
                />

                {/* Subtle Bottom Scrim for Carousel Dots & Caption */}
                <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 via-black/25 to-transparent pointer-events-none" />

                <button
                  type="button"
                  aria-label="Previous community photo"
                  onClick={() =>
                    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length)
                  }
                  className="absolute inset-y-0 left-0 w-1/4 cursor-pointer focus-visible:outline-none"
                />
                <button
                  type="button"
                  aria-label="Next community photo"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length)}
                  className="absolute inset-y-0 right-0 w-1/4 cursor-pointer focus-visible:outline-none"
                />

                {/* Pagination Indicators */}
                <div className="absolute bottom-5 inset-x-0 flex flex-col items-center gap-2 z-10 px-4">
                  <p className="text-xs text-white/90 font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-center">
                    {currentSlide.location} &middot; {currentSlide.caption}
                  </p>
                  <div
                    className="flex items-center gap-2"
                    role="tablist"
                    aria-label="Hero community gallery slides"
                  >
                    {HERO_SLIDES.map((slide, idx) => {
                      const isActive = idx === activeSlide;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={`View photo ${idx + 1}: ${slide.location}`}
                          onClick={() => setActiveSlide(idx)}
                          className={`h-2 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                            isActive
                              ? 'w-6 bg-[#E5FF00]'
                              : 'w-2 bg-white/60 hover:bg-white/90'
                          }`}
                        />
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Overlapping Cream Impact Bar — 1,000+ families via Just Believe Day is the ONLY impact stat */}
        <div
          id="impact"
          className="relative z-20 -mt-14 sm:-mt-16 max-w-[980px] mx-auto px-2 sm:px-6"
        >
          <div className="bg-[#F4F8DF] rounded-[20px] sm:rounded-[24px] py-6 sm:py-8 px-5 sm:px-8 shadow-[0_14px_40px_rgba(4,86,4,0.07)] border border-[#E6EDCA]">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#DCE5BA]">
              <div className="flex flex-col items-center justify-center py-3 sm:py-2 px-3 text-center">
                <span className="text-[13px] font-medium text-[#5B6E54]">
                  {FOUNDATION.flagshipEvent}
                </span>
                <span className="mt-1 font-display font-bold text-[34px] sm:text-[38px] leading-none tracking-[-0.02em] text-[#045604] tabular-nums">
                  {FOUNDATION.impactFigure}
                </span>
                <span className="mt-1 text-[12.5px] font-medium text-[#3E5538]">
                  Families Supported
                </span>
              </div>

              <div className="flex flex-col items-center justify-center py-3 sm:py-2 px-3 text-center">
                <span className="text-[13px] font-medium text-[#5B6E54]">Community Base</span>
                <span className="mt-1.5 font-display font-bold text-[20px] sm:text-[21px] leading-tight text-[#045604]">
                  Bwaise-Kawempe
                </span>
                <span className="mt-1 text-[12.5px] text-[#3E5538]">Kampala, Uganda</span>
              </div>

              <div className="flex flex-col items-center justify-center py-3 sm:py-2 px-3 text-center">
                <span className="text-[13px] font-medium text-[#5B6E54]">Founded By</span>
                <span className="mt-1.5 font-display font-bold text-[20px] sm:text-[21px] leading-tight text-[#045604]">
                  {FOUNDATION.founder}
                </span>
                <span className="mt-1 text-[12.5px] text-[#3E5538]">Community Relief</span>
              </div>

              <div className="flex flex-col items-center justify-center py-3 sm:py-2 px-3 text-center">
                <span className="text-[13px] font-medium text-[#5B6E54]">Key Partners</span>
                <span className="mt-1.5 font-display font-bold text-[19px] sm:text-[20px] leading-tight text-[#045604]">
                  Pearl Bank &amp; MARU Credit
                </span>
                <span className="mt-1 text-[12.5px] text-[#3E5538]">Outreach Sponsors</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
