import { CartItem, Language } from '../types';

export function normalizeTableNumber(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  const match = trimmed.match(/(\d{1,2})/);
  if (!match) return null;
  const num = parseInt(match[1], 10);
  if (Number.isNaN(num) || num < 1 || num > 99) return null;
  return num.toString().padStart(2, '0');
}

export function extractTableFromQrPayload(payload: string): string | null {
  const trimmed = payload.trim();
  if (!trimmed) return null;

  try {
    const url = new URL(trimmed, window.location.origin);
    const paramTable = url.searchParams.get('table');
    if (paramTable) {
      return normalizeTableNumber(paramTable);
    }
  } catch {
    // Not a URL; fall through to pattern matching
  }

  const queryMatch = trimmed.match(/[?&]table=([0-9]{1,2})/i);
  if (queryMatch) {
    return normalizeTableNumber(queryMatch[1]);
  }

  const tableWordMatch = trimmed.match(/table[:\s_-]*([0-9]{1,2})/i);
  if (tableWordMatch) {
    return normalizeTableNumber(tableWordMatch[1]);
  }

  if (/^[0-9]{1,2}$/.test(trimmed)) {
    return normalizeTableNumber(trimmed);
  }

  return null;
}

export function buildTableUrl(tableNumber: string): string {
  const url = new URL(window.location.href);
  url.searchParams.set('table', tableNumber);
  return url.toString();
}

export function formatOrderMessage(params: {
  orderId: string;
  tableNumber: string;
  items: CartItem[];
  totalEtb: number;
  notes: string;
  language: Language;
}): string {
  const { orderId, tableNumber, items, totalEtb, notes } = params;
  const lines: string[] = [
    'XORA CAFE — NEW TABLE ORDER',
    `Order ID: ${orderId}`,
    `Table: ${tableNumber}`,
    '------------------------',
  ];

  for (const entry of items) {
    const lineTotal = entry.item.priceEtb * entry.quantity;
    lines.push(`${entry.quantity}x ${entry.item.name.en} — ${lineTotal} ETB`);
  }

  lines.push('------------------------');
  lines.push(`TOTAL: ${totalEtb} ETB`);

  if (notes.trim()) {
    lines.push(`Notes: ${notes.trim()}`);
  }

  lines.push('');
  lines.push('Status: Awaiting in-person staff confirmation at table.');

  return lines.join('\n');
}

export function buildWhatsAppUrl(phone: string, message: string): string {
  const cleanedPhone = phone.replace(/[^\d]/g, '');
  const encodedMessage = encodeURIComponent(message);
  if (cleanedPhone.length >= 8) {
    return `https://wa.me/${cleanedPhone}?text=${encodedMessage}`;
  }
  return `https://wa.me/?text=${encodedMessage}`;
}
