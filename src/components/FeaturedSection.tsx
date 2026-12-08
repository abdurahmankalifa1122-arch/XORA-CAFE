import { ArrowRight, Coffee } from 'lucide-react';
import { useState } from 'react';
import { FEATURED_IMAGES } from '../data/menu';
import { TRANSLATIONS } from '../data/translations';
import { Language, MenuCategoryId } from '../types';

interface FeaturedSectionProps {
  language: Language;
  onSelectCategory: (category: MenuCategoryId) => void;
}

export function FeaturedSection({ language, onSelectCategory }: FeaturedSectionProps) {
  const t = TRANSLATIONS[language];
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section className="px-3 sm:px-4 pt-6 pb-2">
      <div className="flex items-end justify-between gap-3 mb-3.5">
        <div className="min-w-0">
          <h2 className="text-[18px] sm:text-[20px] font-bold tracking-tight text-[#111111] dark:text-white leading-tight">
            {t.featured.heading}
          </h2>
          <p className="text-[12px] sm:text-[13px] text-[#666666] dark:text-[#A3A3A3] mt-0.5 leading-snug">
            {t.featured.subheading}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onSelectCategory('all')}
          className="min-h-[40px] text-xs font-bold text-[#FF6B00] hover:underline flex items-center gap-1 whitespace-nowrap shrink-0 py-1"
        >
          <span>{t.featured.viewAll}</span>
          <ArrowRight className="w-3.5 h-3.5 shrink-0" />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {t.featured.items.map((item) => {
          const imgSrc = FEATURED_IMAGES[item.id];
          const hasError = failedImages[item.id];

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCategory(item.id as MenuCategoryId)}
              className="group relative aspect-square rounded-2xl overflow-hidden bg-[#1D1612] text-left active:scale-[0.98] transition-transform focus-visible:outline-2 focus-visible:outline-[#FF6B00]"
            >
              {!hasError && imgSrc ? (
                <img
                  src={imgSrc}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((prev) => ({ ...prev, [item.id]: true }))}
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#2B1D14] to-[#111111]">
                  <Coffee className="w-8 h-8 text-[#FF6B00]/60" />
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-3 sm:p-3.5">
                <p className="text-[14px] sm:text-[15px] font-bold text-white leading-tight">
                  {item.title}
                </p>
                <p className="text-[11px] text-white/80 font-medium mt-1 line-clamp-2 leading-snug">
                  {item.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
