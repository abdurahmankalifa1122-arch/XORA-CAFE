import { Moon, ShoppingBag, Sun } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { Language, Theme } from '../types';

interface HeaderProps {
  language: Language;
  onToggleLanguage: () => void;
  theme: Theme;
  onToggleTheme: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onGoHome: () => void;
}

export function Header({
  language,
  onToggleLanguage,
  theme,
  onToggleTheme,
  cartCount,
  onOpenCart,
  onGoHome,
}: HeaderProps) {
  const t = TRANSLATIONS[language];

  return (
    <header className="fixed top-0 left-1/2 -translate-x-1/2 w-full max-w-[520px] z-40 pt-safe bg-white/92 dark:bg-[#111111]/92 backdrop-blur-md border-b border-black/8 dark:border-white/10 transition-colors">
      <div className="h-[56px] px-3 sm:px-4 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onGoHome}
          className="text-left font-extrabold tracking-tight text-[16px] sm:text-[18px] text-[#111111] dark:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#FF6B00] rounded-md py-1"
        >
          XORA <span className="text-[#FF6B00]">CAFE</span>
        </button>

        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onToggleLanguage}
            aria-label="Toggle language between English and Amharic"
            className="h-10 min-w-[44px] px-2 sm:px-2.5 rounded-xl bg-[#F4F4F4] dark:bg-[#1E1E1E] text-[#111111] dark:text-white text-[11px] sm:text-xs font-bold tracking-tight flex items-center justify-center gap-1 sm:gap-1.5 hover:bg-black/10 dark:hover:bg-white/10 active:scale-[0.97] transition-all whitespace-nowrap shrink-0"
          >
            <span className={language === 'en' ? 'text-[#FF6B00]' : 'opacity-60'}>EN</span>
            <span className="opacity-30">/</span>
            <span className={language === 'am' ? 'text-[#FF6B00]' : 'opacity-60'}>አማ</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            className="h-10 w-10 rounded-xl bg-[#F4F4F4] dark:bg-[#1E1E1E] text-[#111111] dark:text-white flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 active:scale-[0.97] transition-all shrink-0"
          >
            {theme === 'light' ? <Moon className="w-[18px] h-[18px]" /> : <Sun className="w-[18px] h-[18px] text-[#FF6B00]" />}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`${t.nav.cart} (${cartCount})`}
            className="relative h-10 min-w-[44px] px-2.5 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center gap-1.5 font-bold text-xs hover:bg-[#e56000] active:scale-[0.97] transition-all shrink-0"
          >
            <ShoppingBag className="w-[17px] h-[17px]" />
            <span className="tabular-nums">{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
