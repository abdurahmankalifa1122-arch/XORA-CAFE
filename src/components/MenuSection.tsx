import { Coffee, Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menu';
import { TRANSLATIONS } from '../data/translations';
import { CartItem, Language, MenuCategoryId, MenuItem } from '../types';

interface MenuSectionProps {
  language: Language;
  selectedCategory: MenuCategoryId;
  onSelectCategory: (category: MenuCategoryId) => void;
  cart: CartItem[];
  onAddToCart: (item: MenuItem) => void;
  onUpdateQuantity: (itemId: string, delta: number) => void;
}

export function MenuSection({
  language,
  selectedCategory,
  onSelectCategory,
  cart,
  onAddToCart,
  onUpdateQuantity,
}: MenuSectionProps) {
  const t = TRANSLATIONS[language];
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredItems =
    selectedCategory === 'all'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const getCartQuantity = (itemId: string) =>
    cart.find((c) => c.item.id === itemId)?.quantity ?? 0;

  return (
    <section id="digital-menu" className="px-3 sm:px-4 pt-5 pb-4">
      <div className="mb-3.5">
        <h2 className="text-[18px] sm:text-[20px] font-bold tracking-tight text-[#111111] dark:text-white leading-tight">
          {t.menu.heading}
        </h2>
        <p className="text-[12px] sm:text-[13px] text-[#666666] dark:text-[#A3A3A3] mt-0.5 leading-snug">
          {t.menu.subheading}
        </p>
      </div>

      {/* Category Filter Strip */}
      <div
        role="tablist"
        aria-label={t.menu.heading}
        className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-3 -mx-3 sm:-mx-4 px-3 sm:px-4"
      >
        {MENU_CATEGORIES.map((category) => {
          const isSelected = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCategory(category)}
              className={`min-h-[40px] px-3.5 sm:px-4 rounded-xl text-[12px] sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all active:scale-[0.97] ${
                isSelected
                  ? 'bg-[#FF6B00] text-white shadow-sm shadow-[#FF6B00]/20'
                  : 'bg-white dark:bg-[#1A1A1A] text-[#333333] dark:text-[#CCCCCC] border border-black/8 dark:border-white/10 hover:border-[#FF6B00]/40'
              }`}
            >
              {t.categories[category]}
            </button>
          );
        })}
      </div>

      {/* Square Product Grid */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 p-8 text-center">
          <p className="text-sm text-[#666666] dark:text-[#A3A3A3]">{t.menu.emptyCategory}</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
          {filteredItems.map((item) => {
            const qty = getCartQuantity(item.id);
            const imgFailed = failedImages[item.id];

            return (
              <article
                key={item.id}
                className="min-w-0 flex flex-col rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 overflow-hidden transition-colors"
              >
                <div className="relative aspect-square w-full bg-[#F4F4F4] dark:bg-[#242424] overflow-hidden">
                  {!imgFailed ? (
                    <img
                      src={item.image}
                      alt={item.name[language]}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      className={`w-full h-full object-cover ${item.imageClassName ?? ''}`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Coffee className="w-9 h-9 text-[#FF6B00]/60" />
                    </div>
                  )}
                </div>

                <div className="p-2.5 sm:p-3 flex flex-col flex-1 justify-between gap-2 min-w-0">
                  <div className="min-w-0">
                    <p className="text-[11px] font-medium text-[#777777] dark:text-[#999999] truncate">
                      {t.categories[item.category]}
                    </p>
                    <h3 className="text-[13px] sm:text-[14px] font-bold text-[#111111] dark:text-white leading-snug mt-0.5 line-clamp-2 sm:line-clamp-1">
                      {item.name[language]}
                    </h3>
                    <p className="text-[11px] sm:text-[12px] text-[#666666] dark:text-[#A3A3A3] leading-snug mt-1 line-clamp-2">
                      {item.description[language]}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 pt-1">
                    <p className="text-[14px] sm:text-[15px] font-extrabold text-[#111111] dark:text-white tabular-nums">
                      {item.priceEtb}{' '}
                      <span className="text-[11px] sm:text-[12px] font-semibold text-[#FF6B00]">
                        {t.currency}
                      </span>
                    </p>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAddToCart(item)}
                        className="w-full min-h-[42px] px-2 py-1.5 rounded-xl bg-[#FF6B00] hover:bg-[#e56000] text-white text-[11px] sm:text-xs font-bold flex items-center justify-center gap-1 sm:gap-1.5 active:scale-[0.97] transition-all text-center leading-tight"
                      >
                        <Plus className="w-3.5 h-3.5 shrink-0" />
                        <span>{t.menu.addToCart}</span>
                      </button>
                    ) : (
                      <div className="w-full min-h-[42px] rounded-xl bg-[#FFF8F1] dark:bg-[#242424] border border-[#FF6B00]/40 flex items-center justify-between px-1">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-9 h-9 rounded-lg bg-white dark:bg-[#1A1A1A] text-[#111111] dark:text-white flex items-center justify-center hover:bg-[#FF6B00] hover:text-white transition-colors"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-extrabold text-[#FF6B00] tabular-nums">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.id, 1)}
                          aria-label="Increase quantity"
                          className="w-9 h-9 rounded-lg bg-[#FF6B00] text-white flex items-center justify-center hover:bg-[#e56000] transition-colors"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
