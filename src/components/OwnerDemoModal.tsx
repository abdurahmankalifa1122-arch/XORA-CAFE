import { Check, Download, QrCode, X } from 'lucide-react';
import QRCode from 'qrcode';
import { useEffect, useState } from 'react';
import { TRANSLATIONS } from '../data/translations';
import { CafeOrderConfig, Language, OrderDestination } from '../types';
import { buildTableUrl } from '../utils/tableParser';

interface OwnerDemoModalProps {
  isOpen: boolean;
  language: Language;
  currentTable: string | null;
  config: CafeOrderConfig;
  onClose: () => void;
  onSelectDemoTable: (tableNumber: string | null) => void;
  onSaveConfig: (nextConfig: CafeOrderConfig) => void;
}

const TABLES = ['01', '02', '03', '04', '05'];

export function OwnerDemoModal({
  isOpen,
  language,
  currentTable,
  config,
  onClose,
  onSelectDemoTable,
  onSaveConfig,
}: OwnerDemoModalProps) {
  const t = TRANSLATIONS[language];
  const [selectedQrTable, setSelectedQrTable] = useState<string>('01');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [draftConfig, setDraftConfig] = useState<CafeOrderConfig>(config);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setDraftConfig(config);
  }, [config, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const url = buildTableUrl(selectedQrTable);
    void QRCode.toDataURL(url, {
      width: 320,
      margin: 2,
      color: {
        dark: '#111111',
        light: '#FFFFFF',
      },
    }).then((dataUrl) => {
      setQrDataUrl(dataUrl);
    });
  }, [isOpen, selectedQrTable]);

  if (!isOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveConfig(draftConfig);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleDownloadQr = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    link.href = qrDataUrl;
    link.download = `xora-cafe-table-${selectedQrTable}.png`;
    link.click();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="owner-demo-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-[520px] bg-white dark:bg-[#141414] rounded-t-3xl sm:rounded-3xl border border-black/10 dark:border-white/10 overflow-hidden max-h-[92dvh] pb-safe flex flex-col">
        <div className="px-4 sm:px-5 py-3.5 sm:py-4 border-b border-black/8 dark:border-white/10 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0">
            <h2
              id="owner-demo-title"
              className="text-sm sm:text-base font-bold text-[#111111] dark:text-white truncate"
            >
              {t.ownerDemo.title}
            </h2>
            <p className="text-[11px] sm:text-xs text-[#666666] dark:text-[#A3A3A3] truncate">
              {t.ownerDemo.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.scanner.close}
            className="w-10 h-10 rounded-xl bg-[#F4F4F4] dark:bg-[#222222] text-[#111111] dark:text-white flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/10 shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto overscroll-contain space-y-5">
          {/* 1. Simulate Customer Table */}
          <div className="rounded-2xl bg-[#FFF8F1] dark:bg-[#1E1E1E] border border-black/6 dark:border-white/10 p-3.5 sm:p-4 space-y-3">
            <div>
              <h3 className="text-sm font-bold text-[#111111] dark:text-white">
                {t.ownerDemo.demoSectionTitle}
              </h3>
              <p className="text-xs text-[#666666] dark:text-[#A3A3A3] mt-0.5 leading-snug">
                {t.ownerDemo.demoSectionBody}
              </p>
            </div>
            <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
              {TABLES.map((num) => {
                const active = currentTable === num;
                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => {
                      onSelectDemoTable(num);
                      onClose();
                    }}
                    className={`min-h-[44px] rounded-xl text-sm font-extrabold tabular-nums transition-all ${
                      active
                        ? 'bg-[#FF6B00] text-white'
                        : 'bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 text-[#111111] dark:text-white hover:border-[#FF6B00]'
                    }`}
                  >
                    {num}
                  </button>
                );
              })}
            </div>
            {currentTable && (
              <button
                type="button"
                onClick={() => onSelectDemoTable(null)}
                className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-white dark:bg-[#141414] border border-black/10 dark:border-white/10 text-xs font-semibold text-[#555555] dark:text-[#CCCCCC] hover:text-[#FF6B00] transition-colors"
              >
                {t.ownerDemo.clearTable}
              </button>
            )}
          </div>

          {/* 2. Live Printable Table QR Codes */}
          <div className="rounded-2xl bg-[#F4F4F4] dark:bg-[#1E1E1E] border border-black/6 dark:border-white/10 p-3.5 sm:p-4 space-y-3">
            <div>
              <h3 className="text-sm font-bold text-[#111111] dark:text-white flex items-center gap-2">
                <QrCode className="w-4 h-4 text-[#FF6B00]" />
                <span>{t.ownerDemo.qrPreviewTitle}</span>
              </h3>
              <p className="text-xs text-[#666666] dark:text-[#A3A3A3] mt-0.5 leading-snug">
                {t.ownerDemo.qrPreviewBody}
              </p>
            </div>

            <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
              {TABLES.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setSelectedQrTable(num)}
                  className={`min-h-[40px] rounded-lg text-xs font-bold tabular-nums transition-colors ${
                    selectedQrTable === num
                      ? 'bg-[#111111] dark:bg-[#FF6B00] text-white'
                      : 'bg-white dark:bg-[#141414] text-[#444444] dark:text-[#CCCCCC]'
                  }`}
                >
                  T-{num}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 bg-white dark:bg-[#141414] rounded-xl p-3 border border-black/6 dark:border-white/10">
              {qrDataUrl && (
                <img
                  src={qrDataUrl}
                  alt={`Table ${selectedQrTable} QR Code`}
                  className="w-20 h-20 sm:w-24 sm:h-24 rounded-lg shrink-0 bg-white p-1"
                />
              )}
              <div className="min-w-[140px] flex-1 space-y-2">
                <p className="text-xs font-bold text-[#111111] dark:text-white">
                  XORA CAFE · Table {selectedQrTable}
                </p>
                <p className="text-[11px] text-[#666666] dark:text-[#A3A3A3] break-all font-mono">
                  ?table={selectedQrTable}
                </p>
                <button
                  type="button"
                  onClick={handleDownloadQr}
                  className="min-h-[38px] px-3 rounded-lg bg-[#FF6B00] text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-[#e56000]"
                >
                  <Download className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.ownerDemo.downloadQr}</span>
                </button>
              </div>
            </div>
          </div>

          {/* 3. WhatsApp / Telegram Destination Configuration */}
          <form
            onSubmit={handleSave}
            className="rounded-2xl bg-white dark:bg-[#1E1E1E] border border-black/10 dark:border-white/10 p-3.5 sm:p-4 space-y-3.5"
          >
            <h3 className="text-sm font-bold text-[#111111] dark:text-white">
              {t.ownerDemo.settingsTitle}
            </h3>

            <div>
              <span className="block text-xs font-semibold text-[#555555] dark:text-[#CCCCCC] mb-1.5">
                {t.ownerDemo.defaultDestination}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {(['whatsapp', 'telegram'] as OrderDestination[]).map((dest) => {
                  const active = draftConfig.destination === dest;
                  return (
                    <button
                      key={dest}
                      type="button"
                      onClick={() => setDraftConfig((prev) => ({ ...prev, destination: dest }))}
                      className={`min-h-[44px] px-2 rounded-xl text-xs font-bold transition-colors ${
                        active
                          ? 'bg-[#FF6B00] text-white'
                          : 'bg-[#F4F4F4] dark:bg-[#141414] text-[#333333] dark:text-[#CCCCCC]'
                      }`}
                    >
                      {dest === 'whatsapp' ? t.cart.whatsappLabel : t.cart.telegramLabel}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="whatsapp-phone"
                className="block text-xs font-semibold text-[#555555] dark:text-[#CCCCCC] mb-1"
              >
                {t.ownerDemo.whatsappNumberLabel}
              </label>
              <input
                id="whatsapp-phone"
                type="tel"
                value={draftConfig.whatsappPhone}
                onChange={(e) =>
                  setDraftConfig((prev) => ({ ...prev, whatsappPhone: e.target.value }))
                }
                placeholder={t.ownerDemo.whatsappPlaceholder}
                className="w-full h-11 px-3.5 rounded-xl bg-[#F4F4F4] dark:bg-[#141414] border border-black/8 dark:border-white/10 text-[16px] sm:text-sm text-[#111111] dark:text-white focus:outline-2 focus:outline-[#FF6B00]"
              />
            </div>

            <div>
              <label
                htmlFor="telegram-token"
                className="block text-xs font-semibold text-[#555555] dark:text-[#CCCCCC] mb-1"
              >
                {t.ownerDemo.telegramTokenLabel}
              </label>
              <input
                id="telegram-token"
                type="text"
                value={draftConfig.telegramBotToken}
                onChange={(e) =>
                  setDraftConfig((prev) => ({ ...prev, telegramBotToken: e.target.value }))
                }
                placeholder={t.ownerDemo.telegramTokenPlaceholder}
                className="w-full h-11 px-3.5 rounded-xl bg-[#F4F4F4] dark:bg-[#141414] border border-black/8 dark:border-white/10 text-[16px] sm:text-sm text-[#111111] dark:text-white focus:outline-2 focus:outline-[#FF6B00]"
              />
            </div>

            <div>
              <label
                htmlFor="telegram-chat"
                className="block text-xs font-semibold text-[#555555] dark:text-[#CCCCCC] mb-1"
              >
                {t.ownerDemo.telegramChatLabel}
              </label>
              <input
                id="telegram-chat"
                type="text"
                value={draftConfig.telegramChatId}
                onChange={(e) =>
                  setDraftConfig((prev) => ({ ...prev, telegramChatId: e.target.value }))
                }
                placeholder={t.ownerDemo.telegramChatPlaceholder}
                className="w-full h-11 px-3.5 rounded-xl bg-[#F4F4F4] dark:bg-[#141414] border border-black/8 dark:border-white/10 text-[16px] sm:text-sm text-[#111111] dark:text-white focus:outline-2 focus:outline-[#FF6B00]"
              />
            </div>

            <button
              type="submit"
              className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-[#111111] dark:bg-[#FF6B00] hover:opacity-90 text-white text-xs font-bold flex items-center justify-center gap-2 transition-opacity"
            >
              {savedNotice && <Check className="w-4 h-4 shrink-0" />}
              <span>{savedNotice ? t.ownerDemo.savedFeedback : t.ownerDemo.saveSettings}</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
