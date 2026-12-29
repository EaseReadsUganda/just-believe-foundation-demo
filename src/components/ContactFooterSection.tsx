import { useState } from 'react';
import { ArrowUpRight, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import { FOUNDATION, buildWhatsAppUrl } from '../data/foundationData';

type ContactDesk = 'donations' | 'inquiries';

export function ContactFooterSection() {
  const [name, setName] = useState('');
  const [desk, setDesk] = useState<ContactDesk>('donations');
  const [message, setMessage] = useState('');

  const targetBase =
    desk === 'donations'
      ? FOUNDATION.donations.whatsappBase
      : FOUNDATION.inquiries.whatsappBase;

  const composedNote = [
    `Hello ${FOUNDATION.name},`,
    name.trim() ? `my name is ${name.trim()}.` : '',
    message.trim()
      ? message.trim()
      : desk === 'donations'
        ? 'I would like to support your community relief work in Bwaise-Kawempe.'
        : 'I would like to get in touch regarding volunteering or partnership.',
  ]
    .filter(Boolean)
    .join(' ');

  const liveWhatsAppHref = buildWhatsAppUrl(targetBase, composedNote);

  return (
    <footer id="contact" className="w-full px-3 sm:px-5 lg:px-6 pb-6 pt-4">
      <div className="max-w-[1340px] mx-auto bg-[#053D05] text-white rounded-[26px] sm:rounded-[32px] px-5 sm:px-10 lg:px-14 pt-12 sm:pt-16 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left Foundation Contact Info & Direct Buttons */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display font-bold text-[clamp(1.95rem,3.6vw,3rem)] leading-[1.08] tracking-[-0.03em] text-white text-balance">
                Connect with Just Believe Foundation.
              </h2>
              <p className="mt-4 text-white/80 text-[15.5px] leading-[1.65] max-w-[460px]">
                Reach us directly by phone or WhatsApp for donations, volunteering, or partnership
                inquiries in Bwaise-Kawempe, Kampala.
              </p>

              {/* Direct Info Rows */}
              <div className="mt-7 space-y-3 text-[14.5px] text-white/85">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#E5FF00] shrink-0 mt-1" aria-hidden="true" />
                  <span>{FOUNDATION.location}</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <User className="w-4 h-4 text-[#E5FF00] shrink-0 mt-1" aria-hidden="true" />
                  <span>Founder: {FOUNDATION.founder}</span>
                </div>
              </div>

              {/* Dedicated Donations & Inquiries Direct Call / WhatsApp Cards */}
              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="rounded-2xl bg-white/8 border border-white/15 p-4 space-y-3">
                  <div>
                    <p className="text-xs font-medium text-[#E5FF00]">Donations Line</p>
                    <p className="mt-0.5 font-display font-bold text-base text-white tabular-nums">
                      {FOUNDATION.donations.display}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildWhatsAppUrl(
                        FOUNDATION.donations.whatsappBase,
                        'Hello Just Believe Foundation, I would like to donate.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3.5 py-2 rounded-full bg-[#E5FF00] hover:bg-[#D8F200] text-[#053D05] font-display font-bold text-xs inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={FOUNDATION.donations.tel}
                      className="min-h-[40px] px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/20 text-white font-display font-semibold text-xs inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#E5FF00]" aria-hidden="true" />
                      <span>Call</span>
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl bg-white/8 border border-white/15 p-4 space-y-3">
                  <div>
                    <p className="text-xs font-medium text-[#E5FF00]">Inquiries &amp; Volunteers</p>
                    <p className="mt-0.5 font-display font-bold text-base text-white tabular-nums">
                      {FOUNDATION.inquiries.display}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <a
                      href={buildWhatsAppUrl(
                        FOUNDATION.inquiries.whatsappBase,
                        'Hello Just Believe Foundation, I have an inquiry.'
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] px-3.5 py-2 rounded-full bg-[#E5FF00] hover:bg-[#D8F200] text-[#053D05] font-display font-bold text-xs inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={FOUNDATION.inquiries.tel}
                      className="min-h-[40px] px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/20 text-white font-display font-semibold text-xs inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#E5FF00]" aria-hidden="true" />
                      <span>Call</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Quick WhatsApp Message Composer */}
          <div className="lg:col-span-6">
            <div className="bg-white/7 border border-white/14 rounded-[22px] p-5 sm:p-8 space-y-4">
              <div>
                <h3 className="font-display font-bold text-lg text-white">
                  Send a WhatsApp message
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-white/75">
                  Compose your note below and continue directly in WhatsApp with our team.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-white/10">
                <button
                  type="button"
                  onClick={() => setDesk('donations')}
                  className={`min-h-[40px] rounded-full text-xs sm:text-sm font-display font-semibold transition-colors cursor-pointer ${
                    desk === 'donations'
                      ? 'bg-[#E5FF00] text-[#053D05]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  Donations Desk
                </button>
                <button
                  type="button"
                  onClick={() => setDesk('inquiries')}
                  className={`min-h-[40px] rounded-full text-xs sm:text-sm font-display font-semibold transition-colors cursor-pointer ${
                    desk === 'inquiries'
                      ? 'bg-[#E5FF00] text-[#053D05]'
                      : 'text-white/85 hover:text-white'
                  }`}
                >
                  Inquiries &amp; Volunteer
                </button>
              </div>

              <div>
                <label htmlFor="wa-name" className="block text-xs font-medium text-white/80 mb-1.5">
                  Your Name (optional)
                </label>
                <input
                  id="wa-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#E5FF00]"
                />
              </div>

              <div>
                <label htmlFor="wa-message" className="block text-xs font-medium text-white/80 mb-1.5">
                  Message
                </label>
                <textarea
                  id="wa-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={
                    desk === 'donations'
                      ? 'Share how you would like to support relief packages...'
                      : 'Ask about volunteering, Just Believe Day, or sponsorship...'
                  }
                  className="w-full rounded-xl bg-white/10 border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/45 focus:outline-none focus:border-[#E5FF00] resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <span className="text-xs text-white/70 tabular-nums">
                  Sending to{' '}
                  {desk === 'donations'
                    ? FOUNDATION.donations.display
                    : FOUNDATION.inquiries.display}
                </span>
                <a
                  href={liveWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] bg-[#E5FF00] hover:bg-[#D8F200] text-[#053D05] font-display font-bold text-sm px-6 py-2.5 rounded-full inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Continue on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Quiet Footer Row with Exact Required Credit Line */}
        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/75">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-5 text-center sm:text-left">
            <a href="#top" className="font-display font-bold text-base sm:text-lg text-white">
              {FOUNDATION.name}
            </a>
            <span className="hidden sm:inline text-white/30">|</span>
            <span className="text-xs sm:text-sm text-white/80">{FOUNDATION.footerCredit}</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-xs sm:text-sm">
            <a href="#mission" className="hover:text-[#E5FF00] transition-colors">
              Mission
            </a>
            <a href="#programs" className="hover:text-[#E5FF00] transition-colors">
              Programs
            </a>
            <a href="#partners" className="hover:text-[#E5FF00] transition-colors">
              Partners
            </a>
            <a href="#volunteer" className="hover:text-[#E5FF00] transition-colors">
              Volunteer
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
