/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { BottomNav } from './components/BottomNav';
import { CartView } from './components/CartView';
import { FeaturedSection } from './components/FeaturedSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSection } from './components/MenuSection';
import { OrdersView } from './components/OrdersView';
import { OwnerDemoModal } from './components/OwnerDemoModal';
import { QRScannerModal } from './components/QRScannerModal';
import { TableBanner } from './components/TableBanner';
import {
  CafeOrderConfig,
  CartItem,
  Language,
  MenuCategoryId,
  MenuItem,
  NavTab,
  OrderDestination,
  SubmittedOrder,
  Theme,
} from './types';
import { safeStorageGet, safeStorageSet } from './utils/storage';
import { normalizeTableNumber } from './utils/tableParser';

const STORAGE_KEYS = {
  lang: 'xora_lang',
  theme: 'xora_theme',
  cart: 'xora_cart',
  orders: 'xora_orders',
  config: 'xora_order_config',
};

const DEFAULT_CONFIG: CafeOrderConfig = {
  destination: 'whatsapp',
  whatsappPhone: '',
  telegramBotToken: '',
  telegramChatId: '',
};

function getTableFromUrl(): string | null {
  const params = new URLSearchParams(window.location.search);
  return normalizeTableNumber(params.get('table'));
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => {
    const saved = safeStorageGet(STORAGE_KEYS.lang);
    return saved === 'am' ? 'am' : 'en';
  });

  const [theme, setTheme] = useState<Theme>(() => {
    const saved = safeStorageGet(STORAGE_KEYS.theme);
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [tableNumber, setTableNumber] = useState<string | null>(() => getTableFromUrl());
  const [activeTab, setActiveTab] = useState<NavTab>('home');
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryId>('all');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = safeStorageGet(STORAGE_KEYS.cart);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<SubmittedOrder[]>(() => {
    try {
      const raw = safeStorageGet(STORAGE_KEYS.orders);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as SubmittedOrder[]) : [];
    } catch {
      return [];
    }
  });

  const [orderConfig, setOrderConfig] = useState<CafeOrderConfig>(() => {
    try {
      const raw = safeStorageGet(STORAGE_KEYS.config);
      if (!raw) return DEFAULT_CONFIG;
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return { ...DEFAULT_CONFIG, ...(parsed as Partial<CafeOrderConfig>) };
      }
      return DEFAULT_CONFIG;
    } catch {
      return DEFAULT_CONFIG;
    }
  });

  const [isScannerOpen, setIsScannerOpen] = useState(false);
  const [isOwnerDemoOpen, setIsOwnerDemoOpen] = useState(false);
  const [lastSubmittedOrder, setLastSubmittedOrder] = useState<SubmittedOrder | null>(null);

  // Sync dark class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    safeStorageSet(STORAGE_KEYS.theme, theme);
  }, [theme]);

  // Persist language
  useEffect(() => {
    safeStorageSet(STORAGE_KEYS.lang, language);
    document.documentElement.lang = language === 'am' ? 'am' : 'en';
  }, [language]);

  // Persist cart, orders, config
  useEffect(() => {
    safeStorageSet(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    safeStorageSet(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    safeStorageSet(STORAGE_KEYS.config, JSON.stringify(orderConfig));
  }, [orderConfig]);

  // Listen to browser navigation / table query param changes
  useEffect(() => {
    const onPopState = () => {
      setTableNumber(getTableFromUrl());
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const applyTableAssignment = useCallback((nextTable: string | null) => {
    setTableNumber(nextTable);
    try {
      const url = new URL(window.location.href);
      if (nextTable) {
        url.searchParams.set('table', nextTable);
      } else {
        url.searchParams.delete('table');
      }
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore history errors in sandboxed iframes
    }
  }, []);

  const handleTableDetected = useCallback(
    (detected: string) => {
      applyTableAssignment(detected);
      setIsScannerOpen(false);
      setActiveTab('menu');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [applyTableAssignment]
  );

  const handleAddToCart = useCallback((item: MenuItem) => {
    setLastSubmittedOrder(null);
    setCart((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const handleUpdateQuantity = useCallback((itemId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((itemId: string) => {
    setCart((prev) => prev.filter((entry) => entry.item.id !== itemId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleSelectCategoryFromHome = useCallback((category: MenuCategoryId) => {
    setSelectedCategory(category);
    setActiveTab('menu');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleTabChange = useCallback((tab: NavTab) => {
    if (tab !== 'cart') {
      setLastSubmittedOrder(null);
    }
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOrderSubmitted = useCallback((order: SubmittedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setLastSubmittedOrder(order);
  }, []);

  const handleChangeDestination = useCallback((dest: OrderDestination) => {
    setOrderConfig((prev) => ({ ...prev, destination: dest }));
  }, []);

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div className="min-h-screen w-full bg-[#F6F1EB] dark:bg-[#080808] transition-colors">
      {/* Centered Mobile-First App Shell (max-w-520px) */}
      <div className="max-w-[520px] w-full mx-auto min-h-screen bg-[#FFF8F1] dark:bg-[#111111] sm:border-x sm:border-black/8 dark:sm:border-white/10 relative overflow-x-clip shadow-none sm:shadow-2xl sm:shadow-black/5">
        <Header
          language={language}
          onToggleLanguage={() => setLanguage((prev) => (prev === 'en' ? 'am' : 'en'))}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
          cartCount={cartCount}
          onOpenCart={() => handleTabChange('cart')}
          onGoHome={() => handleTabChange('home')}
        />

        <main className="main-safe-area min-h-screen">
          <TableBanner
            language={language}
            tableNumber={tableNumber}
            onOpenScanner={() => setIsScannerOpen(true)}
            onOpenDemo={() => setIsOwnerDemoOpen(true)}
          />

          {activeTab === 'home' && (
            <>
              <HeroSection
                language={language}
                onExploreMenu={() => handleSelectCategoryFromHome('all')}
                onScanQr={() => setIsScannerOpen(true)}
              />
              <FeaturedSection
                language={language}
                onSelectCategory={handleSelectCategoryFromHome}
              />
              <MenuSection
                language={language}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                cart={cart}
                onAddToCart={handleAddToCart}
                onUpdateQuantity={handleUpdateQuantity}
              />
            </>
          )}

          {activeTab === 'menu' && (
            <MenuSection
              language={language}
              selectedCategory={selectedCategory}
              onSelectCategory={setSelectedCategory}
              cart={cart}
              onAddToCart={handleAddToCart}
              onUpdateQuantity={handleUpdateQuantity}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersView
              language={language}
              orders={orders}
              onGoToMenu={() => handleTabChange('menu')}
              onOpenOwnerDemo={() => setIsOwnerDemoOpen(true)}
            />
          )}

          {activeTab === 'cart' && (
            <CartView
              language={language}
              tableNumber={tableNumber}
              cart={cart}
              config={orderConfig}
              lastSubmittedOrder={lastSubmittedOrder}
              onUpdateQuantity={handleUpdateQuantity}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
              onChangeDestination={handleChangeDestination}
              onOpenScanner={() => setIsScannerOpen(true)}
              onOpenDemo={() => setIsOwnerDemoOpen(true)}
              onOrderSubmitted={handleOrderSubmitted}
              onGoToMenu={() => handleTabChange('menu')}
              onGoToOrders={() => handleTabChange('orders')}
              onResetConfirmation={() => setLastSubmittedOrder(null)}
            />
          )}
        </main>

        <BottomNav
          language={language}
          activeTab={activeTab}
          onSelectTab={handleTabChange}
          cartCount={cartCount}
          ordersCount={orders.length}
        />

        <QRScannerModal
          isOpen={isScannerOpen}
          language={language}
          onClose={() => setIsScannerOpen(false)}
          onTableDetected={handleTableDetected}
        />

        <OwnerDemoModal
          isOpen={isOwnerDemoOpen}
          language={language}
          currentTable={tableNumber}
          config={orderConfig}
          onClose={() => setIsOwnerDemoOpen(false)}
          onSelectDemoTable={applyTableAssignment}
          onSaveConfig={setOrderConfig}
        />
      </div>
    </div>
  );
}
