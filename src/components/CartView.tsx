import {
  AlertCircle,
  CheckCircle2,
  Coffee,
  MessageCircle,
  Minus,
  Plus,
  QrCode,
  Send,
  SlidersHorizontal,
  Trash2,
} from 'lucide-react';
import { useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import {
  CafeOrderConfig,
  CartItem,
  Language,
  OrderDestination,
  SubmittedOrder,
} from '../types';
import { buildWhatsAppUrl, formatOrderMessage } from '../utils/tableParser';

interface CartViewProps {
  language: Language;
  tableNumber: string | null;
  cart: CartItem[];
  config: CafeOrderConfig;
  lastSubmittedOrder: SubmittedOrder | null;
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onChangeDestination: (dest: OrderDestination) => void;
  onOpenScanner: () => void;
  onOpenDemo: () => void;
  onOrderSubmitted: (order: SubmittedOrder) => void;
  onGoToMenu: () => void;
  onGoToOrders: () => void;
  onResetConfirmation: () => void;
}

export function CartView({
  language,
  tableNumber,
  cart,
  config,
  lastSubmittedOrder,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onChangeDestination,
  onOpenScanner,
  onOpenDemo,
  onOrderSubmitted,
  onGoToMenu,
  onGoToOrders,
  onResetConfirmation,
}: CartViewProps) {
  const t = TRANSLATIONS[language];
  const [notes, setNotes] = useState('');
  const [isSendingTelegram, setIsSendingTelegram] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const totalEtb = cart.reduce(
    (sum, entry) => sum + entry.item.priceEtb * entry.quantity,
    0
  );

  const isTelegramConfigured =
    config.telegramBotToken.trim().length > 10 &&
    config.telegramChatId.trim().length > 0;

  if (lastSubmittedOrder) {
    return (
      <section className="px-3 sm:px-4 pt-5 pb-6 space-y-4">
        <div className="rounded-3xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 p-4 sm:p-6 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-[#FF6B00]/12 text-[#FF6B00] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            <h2 className="text-xl font-extrabold text-[#111111] dark:text-white">
              {t.cart.confirmationTitle}
            </h2>
            <p className="text-sm text-[#444444] dark:text-[#CCCCCC] leading-relaxed">
              {t.cart.confirmationMessage}
            </p>
          </div>

          <div className="rounded-2xl bg-[#FFF8F1] dark:bg-[#222222] p-4 text-left space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#666666] dark:text-[#A3A3A3]">{t.cart.orderIdLabel}</span>
              <span className="font-bold text-[#111111] dark:text-white tabular-nums">
                {lastSubmittedOrder.id}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#666666] dark:text-[#A3A3A3]">{t.cart.tableLabel}</span>
              <span className="font-extrabold text-[#FF6B00] tabular-nums">
                {lastSubmittedOrder.tableNumber}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs pt-1 border-t border-black/6 dark:border-white/10">
              <span className="font-semibold text-[#111111] dark:text-white">{t.cart.total}</span>
              <span className="font-extrabold text-[#111111] dark:text-white tabular-nums">
                {lastSubmittedOrder.totalEtb} {t.currency}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                onResetConfirmation();
                onGoToOrders();
              }}
              className="min-h-[44px] h-auto py-2.5 px-2 rounded-xl bg-[#F4F4F4] dark:bg-[#242424] text-[#111111] dark:text-white text-xs font-bold hover:opacity-90 transition-opacity text-center leading-tight"
            >
              {t.cart.viewOrders}
            </button>
            <button
              type="button"
              onClick={() => {
                onResetConfirmation();
                onGoToMenu();
              }}
              className="min-h-[44px] h-auto py-2.5 px-2 rounded-xl bg-[#FF6B00] text-white text-xs font-bold hover:bg-[#e56000] transition-colors text-center leading-tight"
            >
              {t.cart.backToMenu}
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="px-3 sm:px-4 pt-5 pb-6">
        <h2 className="text-[18px] sm:text-[20px] font-bold tracking-tight text-[#111111] dark:text-white mb-4">
          {t.cart.heading}
        </h2>
        <div className="rounded-3xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 p-6 sm:p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF8F1] dark:bg-[#252525] text-[#FF6B00] flex items-center justify-center mx-auto">
            <Coffee className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <p className="text-base font-bold text-[#111111] dark:text-white">
              {t.cart.emptyTitle}
            </p>
            <p className="text-xs text-[#666666] dark:text-[#A3A3A3] leading-relaxed">
              {t.cart.emptyBody}
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToMenu}
            className="min-h-[44px] px-6 py-2 rounded-xl bg-[#FF6B00] hover:bg-[#e56000] text-white text-xs font-bold transition-colors"
          >
            {t.cart.browseMenu}
          </button>
        </div>
      </section>
    );
  }

  const handleConfirmOrder = async () => {
    setSubmitError(null);
    if (!tableNumber) {
      setSubmitError(t.cart.noTableBody);
      return;
    }

    const orderId = `XR-${Math.floor(1000 + Math.random() * 9000)}`;
    const formattedMessage = formatOrderMessage({
      orderId,
      tableNumber,
      items: cart,
      totalEtb,
      notes,
      language,
    });

    if (config.destination === 'telegram') {
      if (!isTelegramConfigured) {
        setSubmitError(t.cart.telegramNotConfigured);
        return;
      }

      setIsSendingTelegram(true);
      try {
        const res = await fetch(
          `https://api.telegram.org/bot${encodeURIComponent(
            config.telegramBotToken.trim()
          )}/sendMessage`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              chat_id: config.telegramChatId.trim(),
              text: formattedMessage,
            }),
          }
        );

        const data = (await res.json()) as { ok?: boolean; description?: string };
        if (!res.ok || !data.ok) {
          throw new Error(data.description || `HTTP ${res.status}`);
        }

        onOrderSubmitted({
          id: orderId,
          tableNumber,
          items: cart.map((c) => ({
            id: c.item.id,
            nameEn: c.item.name.en,
            nameAm: c.item.name.am,
            priceEtb: c.item.priceEtb,
            quantity: c.quantity,
          })),
          totalEtb,
          notes: notes.trim(),
          destination: 'telegram',
          createdAt: new Date().toISOString(),
          deliveryStatus: 'sent-telegram',
        });
        setNotes('');
      } catch (err) {
        const reason = err instanceof Error ? err.message : 'Unknown error';
        setSubmitError(`${t.cart.telegramErrorPrefix} ${reason}`);
      } finally {
        setIsSendingTelegram(false);
      }
      return;
    }

    // WhatsApp ordering: open prepared WhatsApp link cleanly without window.open
    const waUrl = buildWhatsAppUrl(config.whatsappPhone, formattedMessage);
    const link = document.createElement('a');
    link.href = waUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    link.remove();

    onOrderSubmitted({
      id: orderId,
      tableNumber,
      items: cart.map((c) => ({
        id: c.item.id,
        nameEn: c.item.name.en,
        nameAm: c.item.name.am,
        priceEtb: c.item.priceEtb,
        quantity: c.quantity,
      })),
      totalEtb,
      notes: notes.trim(),
      destination: 'whatsapp',
      createdAt: new Date().toISOString(),
      deliveryStatus: 'sent-whatsapp',
    });
    setNotes('');
  };

  return (
    <section className="px-3 sm:px-4 pt-5 pb-6 space-y-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[18px] sm:text-[20px] font-bold tracking-tight text-[#111111] dark:text-white">
          {t.cart.heading}
        </h2>
        <button
          type="button"
          onClick={onClearCart}
          className="min-h-[36px] px-2 text-xs font-semibold text-[#666666] dark:text-[#A3A3A3] hover:text-[#FF6B00] py-1 shrink-0"
        >
          {t.cart.clearCart}
        </button>
      </div>

      {/* Table verification notice if unassigned */}
      {!tableNumber && (
        <div className="rounded-2xl bg-[#FFF8F1] dark:bg-[#241A12] border border-[#FF6B00]/45 p-3.5 sm:p-4 space-y-3">
          <div className="flex items-start gap-2.5">
            <AlertCircle className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
            <div className="min-w-0">
              <p className="text-sm font-bold text-[#111111] dark:text-white">
                {t.cart.noTableTitle}
              </p>
              <p className="text-xs text-[#555555] dark:text-[#CCCCCC] mt-0.5 leading-snug">
                {t.cart.noTableBody}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onOpenScanner}
              className="min-h-[44px] px-2 py-2 rounded-xl bg-[#FF6B00] text-white text-xs font-bold flex items-center justify-center gap-1.5 text-center leading-tight"
            >
              <QrCode className="w-4 h-4 shrink-0" />
              <span>{t.cart.scanNow}</span>
            </button>
            <button
              type="button"
              onClick={onOpenDemo}
              className="min-h-[44px] px-2 py-2 rounded-xl bg-white dark:bg-[#1A1A1A] border border-black/10 dark:border-white/10 text-xs font-semibold text-[#111111] dark:text-white flex items-center justify-center gap-1.5 text-center leading-tight"
            >
              <SlidersHorizontal className="w-4 h-4 shrink-0" />
              <span>{t.cart.useDemoTable}</span>
            </button>
          </div>
        </div>
      )}

      {/* Cart Items */}
      <div className="rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 divide-y divide-black/6 dark:divide-white/8 overflow-hidden">
        {cart.map(({ item, quantity }) => (
          <div key={item.id} className="p-3 sm:p-3.5 flex items-center gap-2.5 sm:gap-3">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl bg-[#F4F4F4] dark:bg-[#242424] overflow-hidden shrink-0">
              <img
                src={item.image}
                alt={item.name[language]}
                referrerPolicy="no-referrer"
                className={`w-full h-full object-cover ${item.imageClassName ?? ''}`}
              />
            </div>

            <div className="flex-1 min-w-0">
              <h3 className="text-[13px] sm:text-sm font-bold text-[#111111] dark:text-white truncate">
                {item.name[language]}
              </h3>
              <p className="text-xs text-[#666666] dark:text-[#A3A3A3] mt-0.5 tabular-nums">
                {item.priceEtb} {t.currency}
              </p>
              <div className="flex items-center gap-1.5 sm:gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => onUpdateQuantity(item.id, -1)}
                  aria-label="Decrease quantity"
                  className="w-9 h-9 rounded-lg bg-[#F4F4F4] dark:bg-[#262626] text-[#111111] dark:text-white flex items-center justify-center hover:bg-[#FF6B00] hover:text-white transition-colors"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="min-w-[20px] text-center text-xs font-extrabold text-[#111111] dark:text-white tabular-nums">
                  {quantity}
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
            </div>

            <div className="flex flex-col items-end justify-between self-stretch shrink-0">
              <button
                type="button"
                onClick={() => onRemoveItem(item.id)}
                aria-label="Remove item"
                className="w-9 h-9 rounded-lg text-[#888888] hover:text-[#FF6B00] flex items-center justify-center"
              >
                <Trash2 className="w-4 h-4" />
              </button>
              <p className="text-[13px] sm:text-sm font-extrabold text-[#111111] dark:text-white tabular-nums whitespace-nowrap">
                {item.priceEtb * quantity} {t.currency}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Special Instructions */}
      <div className="rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 p-3.5 sm:p-4 space-y-2">
        <label
          htmlFor="order-notes"
          className="block text-xs font-bold text-[#111111] dark:text-white"
        >
          {t.cart.notesLabel}
        </label>
        <textarea
          id="order-notes"
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t.cart.notesPlaceholder}
          className="w-full rounded-xl bg-[#F4F4F4] dark:bg-[#121212] border border-black/8 dark:border-white/10 p-3 text-[16px] sm:text-sm text-[#111111] dark:text-white placeholder:text-[#888888] focus:outline-2 focus:outline-[#FF6B00] resize-none"
        />
      </div>

      {/* Order Destination Selector (WhatsApp / Telegram) */}
      <div className="rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 p-3.5 sm:p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-[#111111] dark:text-white">
            {t.cart.destinationLabel}
          </span>
          <button
            type="button"
            onClick={onOpenDemo}
            className="min-h-[36px] px-1 text-xs font-semibold text-[#FF6B00] hover:underline flex items-center gap-1 shrink-0"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
            <span>{t.cart.configureDestination}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={() => {
              setSubmitError(null);
              onChangeDestination('whatsapp');
            }}
            className={`min-h-[44px] px-2 py-1.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition-all text-center leading-tight ${
              config.destination === 'whatsapp'
                ? 'bg-[#FF6B00] text-white'
                : 'bg-[#F4F4F4] dark:bg-[#242424] text-[#333333] dark:text-[#CCCCCC]'
            }`}
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>{t.cart.whatsappLabel}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setSubmitError(null);
              onChangeDestination('telegram');
            }}
            className={`min-h-[44px] px-2 py-1.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 sm:gap-2 transition-all text-center leading-tight ${
              config.destination === 'telegram'
                ? 'bg-[#FF6B00] text-white'
                : 'bg-[#F4F4F4] dark:bg-[#242424] text-[#333333] dark:text-[#CCCCCC]'
            }`}
          >
            <Send className="w-4 h-4 shrink-0" />
            <span>{t.cart.telegramLabel}</span>
          </button>
        </div>

        <p className="text-[12px] text-[#666666] dark:text-[#A3A3A3] leading-snug">
          {config.destination === 'whatsapp'
            ? config.whatsappPhone.trim()
              ? t.cart.whatsappConfigured
              : t.cart.whatsappNotSet
            : isTelegramConfigured
            ? t.cart.telegramConfigured
            : t.cart.telegramNotConfigured}
        </p>
      </div>

      {/* Summary & Submit */}
      <div className="rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 p-3.5 sm:p-4 space-y-3">
        {tableNumber && (
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="text-[#666666] dark:text-[#A3A3A3]">{t.cart.tableLabel}</span>
            <span className="font-extrabold text-[#FF6B00] tabular-nums">
              {tableNumber}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between gap-2 text-base pt-1 border-t border-black/6 dark:border-white/8">
          <span className="font-bold text-[#111111] dark:text-white">{t.cart.total}</span>
          <span className="font-extrabold text-[#111111] dark:text-white tabular-nums">
            {totalEtb} {t.currency}
          </span>
        </div>

        <p className="text-[12px] text-[#666666] dark:text-[#A3A3A3] leading-snug">
          {t.cart.staffNotice}
        </p>

        {submitError && (
          <div className="rounded-xl bg-red-500/10 border border-red-500/30 p-3 text-xs font-medium text-red-700 dark:text-red-300 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="min-w-0 break-words">{submitError}</span>
          </div>
        )}

        <button
          type="button"
          disabled={!tableNumber || isSendingTelegram || (config.destination === 'telegram' && !isTelegramConfigured)}
          onClick={() => void handleConfirmOrder()}
          className="w-full min-h-[48px] px-3 py-2 rounded-xl bg-[#FF6B00] hover:bg-[#e56000] disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-extrabold flex items-center justify-center gap-2 active:scale-[0.98] transition-all text-center leading-tight"
        >
          <span>{isSendingTelegram ? t.cart.sendingTelegram : t.cart.confirmOrder}</span>
        </button>
      </div>
    </section>
  );
}
