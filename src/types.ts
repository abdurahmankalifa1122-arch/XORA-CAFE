export type Language = 'en' | 'am';

export type Theme = 'light' | 'dark';

export type NavTab = 'home' | 'menu' | 'orders' | 'cart';

export type MenuCategoryId =
  | 'all'
  | 'coffee'
  | 'hot-drinks'
  | 'cold-drinks'
  | 'breakfast'
  | 'main-dishes'
  | 'desserts';

export type OrderDestination = 'whatsapp' | 'telegram';

export interface MenuItem {
  id: string;
  category: Exclude<MenuCategoryId, 'all'>;
  name: {
    en: string;
    am: string;
  };
  description: {
    en: string;
    am: string;
  };
  priceEtb: number;
  image: string;
  imageClassName?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export interface CafeOrderConfig {
  destination: OrderDestination;
  whatsappPhone: string;
  telegramBotToken: string;
  telegramChatId: string;
}

export interface SubmittedOrder {
  id: string;
  tableNumber: string;
  items: {
    id: string;
    nameEn: string;
    nameAm: string;
    priceEtb: number;
    quantity: number;
  }[];
  totalEtb: number;
  notes: string;
  destination: OrderDestination;
  createdAt: string;
  deliveryStatus: 'sent-whatsapp' | 'sent-telegram';
}
