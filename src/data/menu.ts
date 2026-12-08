import { MenuCategoryId, MenuItem } from '../types';

import HERO_IMAGE from '../assets/images/xora_hero_cafe_interior_1796714698105.jpg';
import IMG_HOT_COFFEE from '../assets/images/xora_hot_coffee_1796714072470.jpg';
import IMG_ICED_COFFEE from '../assets/images/xora_iced_coffee_1796714073812.jpg';
import IMG_FRESH_DRINKS from '../assets/images/xora_fresh_drinks_1796714073777.jpg';
import IMG_BREAKFAST_PASTRY from '../assets/images/xora_breakfast_pastry_1796714074516.jpg';
import IMG_ARTISAN_DESSERTS from '../assets/images/xora_artisan_desserts_1796714074435.jpg';

export {
  HERO_IMAGE,
  IMG_ARTISAN_DESSERTS,
  IMG_BREAKFAST_PASTRY,
  IMG_FRESH_DRINKS,
  IMG_HOT_COFFEE,
  IMG_ICED_COFFEE,
};

export const FEATURED_IMAGES: Record<string, string> = {
  coffee: IMG_HOT_COFFEE,
  breakfast: IMG_BREAKFAST_PASTRY,
  desserts: IMG_ARTISAN_DESSERTS,
  'cold-drinks': IMG_FRESH_DRINKS,
};

export const MENU_CATEGORIES: MenuCategoryId[] = [
  'all',
  'coffee',
  'hot-drinks',
  'cold-drinks',
  'breakfast',
  'main-dishes',
  'desserts',
];

export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  {
    id: 'signature-cappuccino',
    category: 'coffee',
    name: {
      en: 'Signature Cappuccino',
      am: 'ልዩ ካፑቺኖ',
    },
    description: {
      en: 'Double Ethiopian espresso topped with velvety micro-foam.',
      am: 'ድርብ የኢትዮጵያ ኤስፕሬሶ ከለስላሳ የወተት አረፋ ጋር።',
    },
    priceEtb: 180,
    image: IMG_HOT_COFFEE,
  },
  {
    id: 'caramel-latte',
    category: 'coffee',
    name: {
      en: 'Caramel Latte',
      am: 'ካራሜል ላቴ',
    },
    description: {
      en: 'Rich espresso layered with steamed milk and roasted caramel.',
      am: 'ጣፋጭ ካራሜል እና ለስላሳ ወተት የተቀላቀለበት ትኩስ ኤስፕሬሶ።',
    },
    priceEtb: 220,
    image: IMG_ICED_COFFEE,
  },
  {
    id: 'espresso',
    category: 'coffee',
    name: {
      en: 'Espresso',
      am: 'ኤስፕሬሶ',
    },
    description: {
      en: 'Single-origin Yirgacheffe shot with bright cocoa aroma.',
      am: 'ከምርጥ የይርጋጨፌ ቡና የተጠመቀ ወፍራም እና መዓዛማ ሾት።',
    },
    priceEtb: 120,
    image: IMG_HOT_COFFEE,
    imageClassName: 'scale-[1.18] object-center',
  },
  {
    id: 'spanish-latte',
    category: 'coffee',
    name: {
      en: 'Spanish Latte',
      am: 'ስፓኒሽ ላቴ',
    },
    description: {
      en: 'Silky condensed milk meets bold double espresso.',
      am: 'በተጠበሰ ወተት እና በድርብ ኤስፕሬሶ የተዘጋጀ ልዩ ጣዕም።',
    },
    priceEtb: 240,
    image: IMG_ICED_COFFEE,
    imageClassName: 'scale-[1.15] object-bottom',
  },

  // HOT DRINKS
  {
    id: 'classic-macchiato',
    category: 'hot-drinks',
    name: {
      en: 'Addis Macchiato',
      am: 'አዲስ ማኪያቶ',
    },
    description: {
      en: 'Traditional balanced espresso marked with warm silky milk.',
      am: 'በባህላዊ የካፌ ስልት በተመጣጠነ ትኩስ ወተት የተዘጋጀ ማኪያቶ።',
    },
    priceEtb: 140,
    image: IMG_HOT_COFFEE,
  },
  {
    id: 'velvet-hot-chocolate',
    category: 'hot-drinks',
    name: {
      en: 'Velvet Hot Chocolate',
      am: 'ትኩስ ቸኮሌት',
    },
    description: {
      en: 'Melted dark cocoa whisked with steamed milk and foam.',
      am: 'ከጥቁር ካካዎ እና ትኩስ ወተት የተዘጋጀ ለስላሳ መጠጥ።',
    },
    priceEtb: 190,
    image: HERO_IMAGE,
    imageClassName: 'scale-[1.35] object-bottom',
  },

  // COLD DRINKS
  {
    id: 'iced-coffee',
    category: 'cold-drinks',
    name: {
      en: 'Iced Coffee',
      am: 'ቀዝቃዛ ቡና',
    },
    description: {
      en: 'Chilled espresso poured over crystal ice and cold milk.',
      am: 'በበረዶ እና በቀዝቃዛ ወተት ላይ የተጨመረ ትኩስ ኤስፕሬሶ።',
    },
    priceEtb: 200,
    image: IMG_ICED_COFFEE,
  },
  {
    id: 'fresh-orange-juice',
    category: 'cold-drinks',
    name: {
      en: 'Fresh Orange Juice',
      am: 'ትኩስ የብርቱካን ጁስ',
    },
    description: {
      en: '100% hand-pressed sweet oranges served chilled.',
      am: '100% ተፈጥሯዊ በእጅ የተጨመቀ ቀዝቃዛ የብርቱካን ጁስ።',
    },
    priceEtb: 180,
    image: IMG_FRESH_DRINKS,
    imageClassName: 'scale-[1.38] object-[18%_55%]',
  },
  {
    id: 'strawberry-smoothie',
    category: 'cold-drinks',
    name: {
      en: 'Strawberry Smoothie',
      am: 'የእንጆሪ ስሙዚ',
    },
    description: {
      en: 'Blended ripe strawberries with chilled yogurt and honey.',
      am: 'በትኩስ እንጆሪ፣ እርጎ እና ተፈጥሯዊ ማር የተፈጨ ቀዝቃዛ ስሙዚ።',
    },
    priceEtb: 250,
    image: IMG_FRESH_DRINKS,
    imageClassName: 'scale-[1.38] object-[84%_52%]',
  },

  // BREAKFAST
  {
    id: 'premium-croissant',
    category: 'breakfast',
    name: {
      en: 'Premium Croissant',
      am: 'ልዩ ክሮይሳንት',
    },
    description: {
      en: 'Flaky French-style laminated butter pastry baked golden.',
      am: 'በንጹህ ቅቤ የተጋገረ ወርቃማ እና ቀላል ክሮይሳንት።',
    },
    priceEtb: 180,
    image: IMG_BREAKFAST_PASTRY,
    imageClassName: 'scale-[1.42] object-[15%_52%]',
  },
  {
    id: 'classic-pancakes',
    category: 'breakfast',
    name: {
      en: 'Classic Pancakes',
      am: 'ክላሲክ ፓንኬክ',
    },
    description: {
      en: 'Fluffy golden stack topped with fresh berries and pure honey.',
      am: 'በትኩስ ፍራፍሬዎች እና በንጹህ ማር የቀረበ ለስላሳ ፓንኬክ።',
    },
    priceEtb: 280,
    image: IMG_BREAKFAST_PASTRY,
    imageClassName: 'scale-[1.35] object-[86%_62%]',
  },
  {
    id: 'special-breakfast-plate',
    category: 'breakfast',
    name: {
      en: 'Special Breakfast Plate',
      am: 'ልዩ የቁርስ ሰሃን',
    },
    description: {
      en: 'Warm croissant, stacked pancakes, berries, honey, and cafe latte.',
      am: 'ትኩስ ክሮይሳንት፣ ፓንኬክ፣ ፍራፍሬ፣ ማር እና ካፌ ላቴ አንድ ላይ።',
    },
    priceEtb: 450,
    image: IMG_BREAKFAST_PASTRY,
  },

  // MAIN DISHES
  {
    id: 'artisan-brunch-platter',
    category: 'main-dishes',
    name: {
      en: 'All-Day Cafe Brunch Plate',
      am: 'የቀን ሙሉ ካፌ ብራንች',
    },
    description: {
      en: 'Butter croissant pairing with warm pancake stack and seasonal fruit.',
      am: 'በቅቤ ክሮይሳንት፣ ፓንኬክ እና ወቅታዊ ፍራፍሬ የቀረበ ሙሉ ምግብ።',
    },
    priceEtb: 420,
    image: IMG_BREAKFAST_PASTRY,
  },
  {
    id: 'patisserie-tasting-plate',
    category: 'main-dishes',
    name: {
      en: 'Chef Pastry & Espresso Pairing',
      am: 'የሼፍ መጋገሪያ እና ቡና',
    },
    description: {
      en: 'Artisanal cafe platter served fresh from the counter.',
      am: 'በቀጥታ ከካፌው መጋገሪያ የቀረበ ትኩስ እና ሙሉ ምግብ።',
    },
    priceEtb: 390,
    image: HERO_IMAGE,
  },

  // DESSERTS
  {
    id: 'chocolate-cake',
    category: 'desserts',
    name: {
      en: 'Chocolate Cake',
      am: 'ቸኮሌት ኬክ',
    },
    description: {
      en: 'Moist triple-layer dark cocoa sponge with ganache glaze.',
      am: 'ባለ ሶስት ንብርብር ለስላሳ ጥቁር ቸኮሌት ኬክ።',
    },
    priceEtb: 250,
    image: IMG_ARTISAN_DESSERTS,
    imageClassName: 'scale-[1.6] object-[16%_62%]',
  },
  {
    id: 'classic-cheesecake',
    category: 'desserts',
    name: {
      en: 'Classic Cheesecake',
      am: 'ክላሲክ ቺዝኬክ',
    },
    description: {
      en: 'Creamy baked cheesecake on a crisp golden biscuit crust.',
      am: 'በቀላል ብስኩት መሰረት ላይ የተጋገረ ለስላሳ ቺዝኬክ።',
    },
    priceEtb: 300,
    image: IMG_ARTISAN_DESSERTS,
    imageClassName: 'scale-[1.7] object-[50%_62%]',
  },
  {
    id: 'tiramisu',
    category: 'desserts',
    name: {
      en: 'Tiramisu',
      am: 'ቲራሚሱ',
    },
    description: {
      en: 'Espresso-soaked ladyfingers layered with mascarpone cream.',
      am: 'በኤስፕሬሶ እና በማስካርፖኔ ክሬም የተዘጋጀ የጣሊያን ጣፋጭ።',
    },
    priceEtb: 320,
    image: IMG_ARTISAN_DESSERTS,
    imageClassName: 'scale-[1.6] object-[85%_62%]',
  },
];
