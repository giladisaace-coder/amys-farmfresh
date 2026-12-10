import { CartItem, CustomerAccount, FilterTab, Product } from '../types';

export const WHATSAPP_NUMBER = '2347073535423';
export const WHATSAPP_DISPLAY = '+2347073535423';
export const CONTACT_EMAIL = 'ameysfarmfresh@gmail.com';
export const FACEBOOK_URL = 'https://www.facebook.com/share/1AFuBb19gM/?mibextid=wwXIfr';
export const TIKTOK_URL = 'https://www.tiktok.com/@amysfamfresh?_r=1&_t=ZS-9C522avveS4';

export const FILTER_TABS: FilterTab[] = [
  'All',
  'Handwash',
  'Liquid Soap',
  'Air Freshener',
  'Bleach',
  'Out of Stock',
];

export const NIGERIAN_STATES: string[] = [
  'Rivers (Port Harcourt)',
  'Lagos',
  'FCT Abuja',
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
];

export const PRODUCTS: Product[] = [
  {
    id: 'handwash',
    name: 'Gentle Moisturizing Handwash',
    category: 'Handwash',
    filterGroup: 'Handwash',
    subtitle: 'Clean · Fresh · Protected',
    description:
      'Rich, skin-friendly foaming cleanser crafted for homes, offices, schools, and hospitality spaces. Available in single pump bottles and wholesale cartons.',
    inStock: true,
    image: '/assets/aistudio/IMG-20261209-WA0032_f08cd1c9.jpg',
    variants: [
      {
        id: 'hw-500-single',
        label: '500ml Single',
        sizeLabel: '500ml',
        packLabel: 'Single Bottle',
        priceNaira: 3000,
      },
      {
        id: 'hw-500-pack6',
        label: '500ml Pack of 6',
        sizeLabel: '500ml',
        packLabel: 'Pack of 6',
        priceNaira: 18000,
        isBulk: true,
      },
      {
        id: 'hw-500-pack12',
        label: '500ml Pack of 12',
        sizeLabel: '500ml',
        packLabel: 'Pack of 12',
        priceNaira: 36000,
        isBulk: true,
      },
      {
        id: 'hw-250-single',
        label: '250ml Single',
        sizeLabel: '250ml',
        packLabel: 'Single Bottle',
        priceNaira: 1500,
      },
    ],
  },
  {
    id: 'liquid-soap',
    name: 'Multi-Purpose Liquid Soap',
    category: 'Liquid Soap',
    filterGroup: 'Liquid Soap',
    subtitle: 'Dishes · Surfaces · Laundry',
    description:
      'High-lather, grease-cutting liquid detergent safe for everyday dishwashing, floor mopping, and household surfaces without harsh residue.',
    inStock: true,
    image: '/assets/aistudio/IMG-20261209-WA0030_3231b6aa.jpg',
    bulkImage: '/assets/aistudio/IMG-20261209-WA0029_fbd4a425.jpg',
    variants: [
      {
        id: 'ls-1000-single',
        label: '1000ml Single',
        sizeLabel: '1000ml',
        packLabel: 'Single Bottle',
        priceNaira: 2300,
      },
      {
        id: 'ls-1000-pack8',
        label: '1000ml Pack of 8',
        sizeLabel: '1000ml',
        packLabel: 'Pack of 8',
        priceNaira: 18400,
        isBulk: true,
      },
      {
        id: 'ls-500-single',
        label: '500ml Single',
        sizeLabel: '500ml',
        packLabel: 'Single Bottle',
        priceNaira: 1400,
      },
      {
        id: 'ls-500-pack16',
        label: '500ml Pack of 16',
        sizeLabel: '500ml',
        packLabel: 'Pack of 16',
        priceNaira: 22400,
        isBulk: true,
      },
      {
        id: 'ls-250-single',
        label: '250ml Single',
        sizeLabel: '250ml',
        packLabel: 'Single Bottle',
        priceNaira: 800,
      },
      {
        id: 'ls-250-pack20',
        label: '250ml Pack of 20',
        sizeLabel: '250ml',
        packLabel: 'Pack of 20',
        priceNaira: 16000,
        isBulk: true,
      },
    ],
  },
  {
    id: 'air-freshener',
    name: 'Botanical Room & Linen Air Freshener',
    category: 'Air Freshener',
    filterGroup: 'Air Freshener',
    subtitle: 'Long-Lasting · Crisp Aroma',
    description:
      'Fine-mist aromatic spray formulated to neutralize stale odors in living rooms, cars, fabrics, and commercial reception areas.',
    inStock: true,
    video: '/assets/aistudio/VID-20261209-WA0033_180d6ea1.mp4',
    illustrationKey: 'air-freshener',
    variants: [
      {
        id: 'af-500-single',
        label: '500ml Single',
        sizeLabel: '500ml',
        packLabel: 'Single Bottle',
        priceNaira: 2500,
      },
      {
        id: 'af-500-pack6',
        label: '500ml Pack of 6',
        sizeLabel: '500ml',
        packLabel: 'Pack of 6',
        priceNaira: 15000,
        isBulk: true,
      },
      {
        id: 'af-250-single',
        label: '250ml Single',
        sizeLabel: '250ml',
        packLabel: 'Single Bottle',
        priceNaira: 1250,
      },
      {
        id: 'af-250-pack12',
        label: '250ml Pack of 12',
        sizeLabel: '250ml',
        packLabel: 'Pack of 12',
        priceNaira: 15000,
        isBulk: true,
      },
    ],
  },
  {
    id: 'bleach',
    name: 'Concentrated Brightening Bleach',
    category: 'Bleach',
    filterGroup: 'Bleach',
    subtitle: 'Whites · Stain Removal · Hygiene',
    description:
      'Dependable whitening and deep-cleaning bleach for crisp white fabrics, bathroom tiles, and kitchen sanitation.',
    inStock: true,
    image: '/assets/aistudio/file_0000000095fc81f49655ee7bd8870023_9ea577d5.png',
    illustrationKey: 'bleach',
    variants: [
      {
        id: 'bl-100-single',
        label: '100ml Single',
        sizeLabel: '100ml',
        packLabel: 'Single Bottle',
        priceNaira: 2500,
      },
      {
        id: 'bl-100-pack12',
        label: '100ml Pack of 12',
        sizeLabel: '100ml',
        packLabel: 'Pack of 12',
        priceNaira: 30000,
        isBulk: true,
      },
    ],
  },
  {
    id: 'glass-cleaner',
    name: 'Streak-Free Glass Cleaner',
    category: 'Glass Cleaner',
    filterGroup: 'Out of Stock',
    subtitle: 'Mirrors · Windows · Chrome',
    description:
      'Quick-drying clarity formula for windows, glass tables, and display mirrors. Currently undergoing batch restocking in Port Harcourt.',
    inStock: false,
    illustrationKey: 'glass-cleaner',
    variants: [],
  },
  {
    id: 'disinfectant',
    name: 'Pine Surface Disinfectant',
    category: 'Disinfectant',
    filterGroup: 'Out of Stock',
    subtitle: 'Floors · Bathrooms · High-Touch Areas',
    description:
      'Concentrated antimicrobial cleaner with a crisp botanical pine finish. Next production batch opens soon—request a WhatsApp restock alert.',
    inStock: false,
    illustrationKey: 'disinfectant',
    variants: [],
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function buildOrderWhatsAppMessage(params: {
  items: CartItem[];
  deliveryState: string;
  deliveryAddress?: string;
  customer?: CustomerAccount | null;
}): string {
  const { items, deliveryState, deliveryAddress, customer } = params;
  const total = items.reduce((sum, item) => sum + item.unitPriceNaira * item.quantity, 0);

  const lines: string[] = [
    "Hello Amy's FarmFresh, I would like to place an order:",
    '',
    ...items.map(
      (item, index) =>
        `${index + 1}. ${item.productName} — ${item.variantLabel} x ${item.quantity} = ${formatNaira(
          item.unitPriceNaira * item.quantity
        )}`
    ),
    '',
    `Order Total: ${formatNaira(total)}`,
  ];

  const resolvedState = deliveryState || customer?.state || 'Rivers (Port Harcourt)';
  const resolvedAddress = deliveryAddress?.trim() || customer?.address?.trim() || '';

  if (customer) {
    lines.push('');
    lines.push(`Customer Name: ${customer.name}`);
    if (customer.phone) lines.push(`Phone / WhatsApp: ${customer.phone}`);
    if (customer.email) lines.push(`Email: ${customer.email}`);
  }

  lines.push(`Delivery State / Location: ${resolvedState}, Nigeria`);
  if (resolvedAddress) {
    lines.push(`Delivery Address: ${resolvedAddress}`);
  }

  lines.push('');
  lines.push('Please confirm availability and delivery fee. Thank you!');

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(params: {
  items: CartItem[];
  deliveryState: string;
  deliveryAddress?: string;
  customer?: CustomerAccount | null;
}): string {
  const message = buildOrderWhatsAppMessage(params);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(customer?: CustomerAccount | null, deliveryState?: string): string {
  const lines = ["Hello Amy's FarmFresh, I would like to place an order or ask about your cleaning products."];
  if (customer) {
    lines.push(`Name: ${customer.name}`);
    if (customer.phone) lines.push(`Phone: ${customer.phone}`);
    if (customer.address) lines.push(`Address: ${customer.address}`);
  }
  lines.push(`Delivery Location: ${deliveryState || customer?.state || 'Port Harcourt, Rivers State'}, Nigeria`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}

export function buildRestockAlertWhatsAppUrl(
  productName: string,
  customer?: CustomerAccount | null,
  deliveryState?: string
): string {
  const lines = [
    `Hello Amy's FarmFresh, please notify me when "${productName}" is back in stock.`,
  ];
  if (customer) {
    lines.push(`Customer Name: ${customer.name}`);
    if (customer.phone) lines.push(`Phone / WhatsApp: ${customer.phone}`);
  }
  lines.push(`Delivery Location: ${deliveryState || customer?.state || 'Port Harcourt, Rivers State'}, Nigeria`);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
