import { useEffect, useState } from 'react';
import { ArrowUpRight, Pause, Play, SkipForward, X } from 'lucide-react';
import {
  FOUNDATION,
  HIGHLIGHT_FRAMES,
  buildWhatsAppUrl,
} from '../data/foundationData';
import { ResilientImage } from './ResilientImage';

interface HighlightsModalProps {
  onClose: () => void;
}

const DONATE_WHATSAPP = buildWhatsAppUrl(
  FOUNDATION.donations.whatsappBase,
  'Hello Just Believe Foundation, I would like to support Just Believe Day.'
);

export function HighlightsModal({ onClose }: HighlightsModalProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  const frame = HIGHLIGHT_FRAMES[frameIndex];

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setFrameIndex((idx) => (idx + 1) % HIGHLIGHT_FRAMES.length);
          return 0;
        }
        return prev + 2;
      });
    }, 150);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Just Believe Day Community Highlights"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div className="relative w-full max-w-[720px] bg-white rounded-[26px] shadow-[0_28px_70px_rgba(4,40,4,0.28)] border border-[#E2ECE0] overflow-hidden my-auto">
        <div className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 border-b border-[#EAF1E8]">
          <h3 className="font-display font-bold text-[#045604] text-[17px] sm:text-[18px] tracking-[-0.015em]">
            Just Believe Day &middot; {FOUNDATION.shortLocation}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close community highlights"
            className="w-10 h-10 rounded-full bg-[#F2F7F0] hover:bg-[#E3EFE0] text-[#045604] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#045604]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 sm:p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          <div className="relative rounded-[20px] overflow-hidden aspect-[4/3] sm:aspect-[16/10] bg-[#042A04]">
            <ResilientImage
              key={frame.id}
              src={frame.image}
              alt={frame.title}
              fallbackTitle={frame.title}
              className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-linear ${
                isPlaying ? 'scale-105' : 'scale-100'
              }`}
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/20" />

            {/* Top Progress Bars */}
            <div className="absolute top-4 inset-x-4 flex gap-2">
              {HIGHLIGHT_FRAMES.map((item, idx) => (
                <div key={item.id} className="h-1 flex-1 rounded-full bg-white/30 overflow-hidden">
                  <div
                    className="h-full bg-[#E5FF00] transition-all duration-150"
                    style={{
                      width:
                        idx < frameIndex ? '100%' : idx === frameIndex ? `${progress}%` : '0%',
                    }}
                  />
                </div>
              ))}
            </div>

            {/* Caption & Controls */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 text-white">
              <p className="text-xs font-medium text-[#E5FF00]">{frame.title}</p>
              <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-white/95 max-w-2xl">
                {frame.note}
              </p>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{isPlaying ? 'Pause' : 'Play'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFrameIndex((idx) => (idx + 1) % HIGHLIGHT_FRAMES.length);
                      setProgress(0);
                    }}
                    className="min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-xs font-medium text-white transition-colors cursor-pointer"
                  >
                    <SkipForward className="w-3.5 h-3.5" />
                    <span>Next</span>
                  </button>
                </div>

                <a
                  href={DONATE_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[38px] bg-[#E5FF00] hover:bg-[#D8F200] text-[#053D05] font-display font-bold text-xs px-4 py-2 rounded-full inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <span>Donate via WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {HIGHLIGHT_FRAMES.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setFrameIndex(idx);
                  setProgress(0);
                  setIsPlaying(true);
                }}
                className={`text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                  idx === frameIndex
                    ? 'bg-[#F4F8DF] border-[#045604] text-[#045604]'
                    : 'bg-[#F8FBF7] border-[#E2ECE0] text-[#455945] hover:border-[#9EB89A]'
                }`}
              >
                <p className="font-display font-semibold text-xs leading-snug">{item.title}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
