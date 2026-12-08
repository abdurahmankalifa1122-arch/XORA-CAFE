import { Clock, QrCode, ReceiptText, SlidersHorizontal } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { Language, SubmittedOrder } from '../types';

interface OrdersViewProps {
  language: Language;
  orders: SubmittedOrder[];
  onGoToMenu: () => void;
  onOpenOwnerDemo: () => void;
}

export function OrdersView({
  language,
  orders,
  onGoToMenu,
  onOpenOwnerDemo,
}: OrdersViewProps) {
  const t = TRANSLATIONS[language];

  return (
    <section className="px-3 sm:px-4 pt-5 pb-6 space-y-5">
      <div>
        <h2 className="text-[18px] sm:text-[20px] font-bold tracking-tight text-[#111111] dark:text-white leading-tight">
          {t.orders.heading}
        </h2>
        <p className="text-[12px] sm:text-[13px] text-[#666666] dark:text-[#A3A3A3] mt-0.5 leading-snug">
          {t.orders.subheading}
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-3xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 p-6 sm:p-8 text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FFF8F1] dark:bg-[#252525] text-[#FF6B00] flex items-center justify-center mx-auto">
            <ReceiptText className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <p className="text-base font-bold text-[#111111] dark:text-white">
              {t.orders.emptyTitle}
            </p>
            <p className="text-xs text-[#666666] dark:text-[#A3A3A3] leading-relaxed">
              {t.orders.emptyBody}
            </p>
          </div>
          <button
            type="button"
            onClick={onGoToMenu}
            className="min-h-[44px] px-6 rounded-xl bg-[#FF6B00] hover:bg-[#e56000] text-white text-xs font-bold transition-colors"
          >
            {t.orders.goToMenu}
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 p-3.5 sm:p-4 space-y-3"
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-[#111111] dark:text-white tabular-nums">
                    {order.id} · {t.orders.tablePrefix} {order.tableNumber}
                  </p>
                  <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3] mt-0.5">
                    {new Date(order.createdAt).toLocaleTimeString([], {
                      hour: '2-digit',
                      minute: '2-digit',
                    })}{' '}
                    ·{' '}
                    {order.deliveryStatus === 'sent-telegram'
                      ? t.orders.sentViaTelegram
                      : t.orders.sentViaWhatsApp}
                  </p>
                </div>
                <span className="text-sm font-extrabold text-[#FF6B00] tabular-nums shrink-0">
                  {order.totalEtb} {t.currency}
                </span>
              </div>

              <div className="border-t border-black/6 dark:border-white/8 pt-2.5 space-y-1.5">
                {order.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-2 text-xs text-[#333333] dark:text-[#DDDDDD]"
                  >
                    <span className="min-w-0 break-words">
                      {item.quantity}x {language === 'am' ? item.nameAm : item.nameEn}
                    </span>
                    <span className="font-semibold tabular-nums shrink-0">
                      {item.priceEtb * item.quantity} {t.currency}
                    </span>
                  </div>
                ))}
                {order.notes && (
                  <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3] pt-1 break-words">
                    {order.notes}
                  </p>
                )}
              </div>

              <div className="rounded-xl bg-[#FFF8F1] dark:bg-[#241B14] px-3 py-2 flex items-center gap-2 text-xs font-semibold text-[#111111] dark:text-white">
                <Clock className="w-4 h-4 text-[#FF6B00] shrink-0" />
                <span>{t.orders.statusAwaiting}</span>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Owner Demo & QR Kit Trigger */}
      <div className="rounded-2xl bg-white dark:bg-[#1A1A1A] border border-black/8 dark:border-white/10 p-3.5 sm:p-4 space-y-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/12 text-[#FF6B00] flex items-center justify-center shrink-0">
            <QrCode className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-[#111111] dark:text-white">
              {t.orders.ownerKitTitle}
            </h3>
            <p className="text-xs text-[#666666] dark:text-[#A3A3A3] mt-0.5 leading-snug">
              {t.orders.ownerKitSubtitle}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onOpenOwnerDemo}
          className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#111111] dark:bg-[#2A2A2A] hover:bg-[#FF6B00] dark:hover:bg-[#FF6B00] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors text-center leading-tight"
        >
          <SlidersHorizontal className="w-4 h-4 shrink-0" />
          <span>{t.orders.openOwnerKit}</span>
        </button>
      </div>
    </section>
  );
}
