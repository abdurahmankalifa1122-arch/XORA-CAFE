import { Lock, QrCode, SlidersHorizontal } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { Language } from '../types';

interface TableBannerProps {
  language: Language;
  tableNumber: string | null;
  onOpenScanner: () => void;
  onOpenDemo: () => void;
}

export function TableBanner({
  language,
  tableNumber,
  onOpenScanner,
  onOpenDemo,
}: TableBannerProps) {
  const t = TRANSLATIONS[language];

  if (tableNumber) {
    const label =
      language === 'am'
        ? `${t.tableBanner.assignedPrefix} ${tableNumber} ${t.tableBanner.assignedSuffix}`
        : `${t.tableBanner.assignedPrefix} ${tableNumber}`;

    return (
      <div className="px-3 sm:px-4 pt-3">
        <div className="w-full rounded-2xl bg-[#FF6B00] text-white px-3 sm:px-4 py-3 flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 shadow-sm shadow-[#FF6B00]/20">
          <div className="flex items-center gap-2.5 min-w-[160px] flex-1">
            <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-[13px] sm:text-sm font-extrabold tracking-wide leading-snug break-words">
                {label}
              </p>
              <p className="text-[11px] text-white/85 font-medium leading-tight mt-0.5">
                {t.tableBanner.lockedHint}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenDemo}
            aria-label={t.tableBanner.demoButton}
            className="min-h-[40px] px-2.5 rounded-xl bg-white/18 hover:bg-white/25 text-white text-[11px] font-semibold flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
            <span>{t.tableBanner.demoButton}</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="px-3 sm:px-4 pt-3">
      <div className="w-full rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 p-3.5 flex flex-col gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#FF6B00]/12 text-[#FF6B00] flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" />
          </div>
          <p className="text-[13px] font-medium text-[#222222] dark:text-[#E5E5E5] leading-snug min-w-0">
            {t.tableBanner.unassigned}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={onOpenScanner}
            className="min-h-[44px] px-2 py-2 rounded-xl bg-[#FF6B00] hover:bg-[#e56000] text-white text-xs font-bold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all text-center leading-tight"
          >
            <QrCode className="w-4 h-4 shrink-0" />
            <span>{t.tableBanner.scanButton}</span>
          </button>
          <button
            type="button"
            onClick={onOpenDemo}
            className="min-h-[44px] px-2 py-2 rounded-xl bg-[#F4F4F4] dark:bg-[#252525] hover:bg-black/10 dark:hover:bg-white/10 text-[#111111] dark:text-white text-xs font-semibold flex items-center justify-center gap-1.5 active:scale-[0.98] transition-all text-center leading-tight"
          >
            <SlidersHorizontal className="w-4 h-4 shrink-0" />
            <span>{t.tableBanner.demoButton}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
