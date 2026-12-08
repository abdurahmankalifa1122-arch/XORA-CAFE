import { Coffee, Home, ReceiptText, ShoppingBag } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { Language, NavTab } from '../types';

interface BottomNavProps {
  language: Language;
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  cartCount: number;
  ordersCount: number;
}

export function BottomNav({
  language,
  activeTab,
  onSelectTab,
  cartCount,
  ordersCount,
}: BottomNavProps) {
  const t = TRANSLATIONS[language];

  const items: { id: NavTab; label: string; icon: typeof Home; badge?: number }[] = [
    { id: 'home', label: t.nav.home, icon: Home },
    { id: 'menu', label: t.nav.menu, icon: Coffee },
    { id: 'orders', label: t.nav.orders, icon: ReceiptText, badge: ordersCount > 0 ? ordersCount : undefined },
    { id: 'cart', label: t.nav.cart, icon: ShoppingBag, badge: cartCount > 0 ? cartCount : undefined },
  ];

  return (
    <nav
      aria-label="Primary navigation"
      className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[520px] z-40 bg-white/95 dark:bg-[#111111]/95 backdrop-blur-md border-t border-black/8 dark:border-white/10 pb-[env(safe-area-inset-bottom,0px)] transition-colors"
    >
      <div className="grid grid-cols-4 h-[60px] items-center">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative h-full min-w-0 px-1 flex flex-col items-center justify-center gap-1 transition-colors focus-visible:outline-2 focus-visible:outline-[#FF6B00] ${
                isActive
                  ? 'text-[#FF6B00]'
                  : 'text-[#666666] dark:text-[#999999] hover:text-[#111111] dark:hover:text-white'
              }`}
            >
              <div className="relative">
                <Icon className="w-[21px] h-[21px]" strokeWidth={isActive ? 2.4 : 1.9} />
                {item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#FF6B00] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[11px] leading-none truncate max-w-full ${isActive ? 'font-bold' : 'font-medium'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
