import { ArrowRight, Coffee, QrCode } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE } from '../data/menu';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface HeroSectionProps {
  language: Language;
  onExploreMenu: () => void;
  onScanQr: () => void;
}

export function HeroSection({ language, onExploreMenu, onScanQr }: HeroSectionProps) {
  const t = TRANSLATIONS[language];
  const [imgError, setImgError] = useState(false);

  return (
    <section className="px-3 sm:px-4 pt-3">
      <div className="relative w-full min-h-[290px] sm:min-h-0 sm:aspect-[4/3] rounded-3xl overflow-hidden bg-[#1D1612] flex flex-col justify-end">
        {!imgError ? (
          <img
            src={HERO_IMAGE}
            alt="XORA CAFE espresso bar, latte art cappuccino, and butter croissants"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="absolute inset-0 w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2B1D14] to-[#111111]">
            <Coffee className="w-12 h-12 text-[#FF6B00]/60" />
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/15" />

        <div className="relative z-10 w-full p-4 sm:p-5 flex flex-col gap-3">
          <div>
            <h1 className="text-[24px] sm:text-[31px] font-extrabold text-white leading-[1.08] tracking-tight text-balance">
              <span className="block">{t.hero.line1}</span>
              <span className="block text-[#FF6B00]">{t.hero.line2}</span>
            </h1>
            <p className="text-[13px] sm:text-[14px] text-white/90 font-medium mt-1.5 leading-snug">
              {t.hero.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:gap-2.5 pt-1">
            <button
              type="button"
              onClick={onExploreMenu}
              className="min-h-[44px] sm:h-12 px-2.5 sm:px-4 py-2 rounded-xl bg-[#FF6B00] hover:bg-[#e56000] text-white text-[11px] sm:text-[13px] font-bold tracking-wide flex items-center justify-center gap-1.5 sm:gap-2 active:scale-[0.98] transition-all text-center leading-tight"
            >
              <span>{t.hero.exploreMenu}</span>
              <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onScanQr}
              className="min-h-[44px] sm:h-12 px-2.5 sm:px-4 py-2 rounded-xl bg-white/18 hover:bg-white/26 backdrop-blur-md border border-white/25 text-white text-[11px] sm:text-[13px] font-bold tracking-wide flex items-center justify-center gap-1.5 sm:gap-2 active:scale-[0.98] transition-all text-center leading-tight"
            >
              <QrCode className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
              <span>{t.hero.scanQr}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
