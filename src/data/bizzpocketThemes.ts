export const BIZZPOCKET_THEMES_BASE_URL = 'https://bizzpocket-themes-live.vercel.app';

export function getThemeLiveUrl(themeId: string, embed = false): string {
  return `${BIZZPOCKET_THEMES_BASE_URL}/themes/${themeId}${embed ? '?embed=1' : ''}`;
}

export interface ThemeStylePreset {
  id: string;
  name: string;
  description: string;
  swatch: [string, string, string];
  colors: Partial<BizzPocketTheme['tokens']['colors']>;
}

export interface ThemeSampleProduct {
  id: string;
  name: string;
  category: string;
  price: string;
  compareAtPrice?: string;
  badge?: string;
}

export interface BizzPocketTheme {
  id: string;
  name: string;
  packageName: string;
  tagline: string;
  verticals: string[];
  locales: string[];
  budgets: {
    clientTotalKb: number;
    clientPageKb: number;
    cssTotalKb: number;
    cssPageKb: number;
  };
  tokens: {
    colors: {
      primary: string;
      primaryForeground: string;
      accent: string;
      accentForeground: string;
      background: string;
      surface?: string;
      foreground: string;
      muted: string;
      mutedForeground: string;
      border: string;
      sale?: string;
    };
    darkColors?: {
      primary: string;
      primaryForeground: string;
      accent: string;
      accentForeground: string;
      background: string;
      foreground: string;
      muted: string;
      mutedForeground: string;
      border: string;
    };
    fonts: {
      heading: string;
      body: string;
      mono: string;
      headingLabel: string;
      bodyLabel: string;
    };
    radius: {
      s: string;
      m: string;
      l: string;
    };
  };
  stylePresets?: ThemeStylePreset[];
  preview: {
    announcement: string;
    storeName: string;
    navItems: string[];
    heroEyebrow: string;
    heroHeadline: string;
    heroSubhead: string;
    heroCta: string;
    products: ThemeSampleProduct[];
  };
}

export const bizzpocketThemes: BizzPocketTheme[] = [
  {
    id: 'atelier',
    name: 'Maison Atelier',
    packageName: '@bizzpocket/theme-atelier',
    tagline: 'Editorial luxury fashion storefront with sharp architectural lines and serif display.',
    verticals: ['fashion', 'general'],
    locales: ['en'],
    budgets: { clientTotalKb: 50, clientPageKb: 30, cssTotalKb: 24, cssPageKb: 16 },
    tokens: {
      colors: {
        primary: '#141414',
        primaryForeground: '#FAF8F5',
        accent: '#B48C5A',
        accentForeground: '#FFFFFF',
        background: '#FAF8F5',
        foreground: '#141414',
        muted: '#F0EDE8',
        mutedForeground: '#6E6E6E',
        border: '#E4DFD6',
        sale: '#BE2828',
      },
      fonts: {
        heading: '"Bodoni Moda", Georgia, serif',
        body: '"Jost", system-ui, sans-serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        headingLabel: 'Bodoni Moda',
        bodyLabel: 'Jost',
      },
      radius: { s: '0px', m: '0px', l: '0px' },
    },
    preview: {
      announcement: 'AUTUMN / WINTER CAPSULE — COMPLIMENTARY EXPRESS SHIPPING',
      storeName: 'MAISON ATELIER',
      navItems: ['Collections', 'Ready-to-Wear', 'Lookbook', 'Journal'],
      heroEyebrow: 'ATELIER EDITION 04',
      heroHeadline: 'Tailored silhouettes in raw silk and wool.',
      heroSubhead: 'Small-batch tailoring cut for longevity, proportion, and quiet restraint.',
      heroCta: 'Explore Collection',
      products: [
        { id: 'at-1', name: 'Double-Breasted Wool Coat', category: 'Outerwear', price: '$480', badge: 'New' },
        { id: 'at-2', name: 'Pleated Raw Silk Trouser', category: 'Tailoring', price: '$240' },
        { id: 'at-3', name: 'Structured Calfskin Tote', category: 'Leather', price: '$310', compareAtPrice: '$360', badge: 'Archive' },
      ],
    },
  },
  {
    id: 'street-wear',
    name: 'Street Wear',
    packageName: '@bizzpocket/theme-street-wear',
    tagline: 'Neo-brutalist limited-drop storefront with high-contrast borders and display type.',
    verticals: ['fashion', 'general'],
    locales: ['en', 'hi'],
    budgets: { clientTotalKb: 50, clientPageKb: 30, cssTotalKb: 24, cssPageKb: 16 },
    tokens: {
      colors: {
        primary: '#0A0A0A',
        primaryForeground: '#F3F3EE',
        accent: '#D4FF00',
        accentForeground: '#0A0A0A',
        background: '#F3F3EE',
        surface: '#FFFFFF',
        foreground: '#0A0A0A',
        muted: '#E6E6DF',
        mutedForeground: '#52524E',
        border: '#0A0A0A',
        sale: '#FF2A85',
      },
      fonts: {
        heading: '"Anton", Impact, sans-serif',
        body: '"Space Grotesk", system-ui, sans-serif',
        mono: '"Space Mono", ui-monospace, monospace',
        headingLabel: 'Anton',
        bodyLabel: 'Space Grotesk',
      },
      radius: { s: '0px', m: '0px', l: '0px' },
    },
    preview: {
      announcement: 'DROP 09 LIVE NOW // WORLDWIDE DISPATCH IN 24H',
      storeName: 'KINETIC/SUPPLY',
      navItems: ['Drops', 'Tees', 'Outerwear', 'Archive'],
      heroEyebrow: 'LIMITED RELEASE // 250 UNITS',
      heroHeadline: 'HEAVYWEIGHT 420GSM GARMENT DYED.',
      heroSubhead: 'Boxy cuts, puff-print graphics, and numbered woven labels. Zero restocks.',
      heroCta: 'SHOP DROP 09',
      products: [
        { id: 'sw-1', name: '420GSM Acid Wash Hoodie', category: 'Drop 09', price: '₹4,499', badge: 'HOT' },
        { id: 'sw-2', name: 'Cargo Ripstop Pant', category: 'Utility', price: '₹3,899' },
        { id: 'sw-3', name: 'Graphic Heavy Tee', category: 'Basics', price: '₹1,699', compareAtPrice: '₹2,199', badge: '-22%' },
      ],
    },
  },
  {
    id: 'lavanya',
    name: 'Lavanya',
    packageName: '@bizzpocket/theme-lavanya',
    tagline: 'Indian ethnic and contemporary women’s apparel storefront with warm gold accents.',
    verticals: ['fashion', 'general'],
    locales: ['en', 'hi'],
    budgets: { clientTotalKb: 50, clientPageKb: 30, cssTotalKb: 20, cssPageKb: 14 },
    tokens: {
      colors: {
        primary: '#2A1428',
        primaryForeground: '#FAF5F7',
        accent: '#D97706',
        accentForeground: '#FFFFFF',
        background: '#FFFFFF',
        foreground: '#1C1917',
        muted: '#F7F3EE',
        mutedForeground: '#57534E',
        border: '#E7DFD5',
        sale: '#B91C1C',
      },
      fonts: {
        heading: '"Playfair Display", Georgia, serif',
        body: '"Instrument Sans", system-ui, sans-serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        headingLabel: 'Playfair Display',
        bodyLabel: 'Instrument Sans',
      },
      radius: { s: '2px', m: '4px', l: '8px' },
    },
    preview: {
      announcement: 'FESTIVE EDIT 2026 — HANDWOVEN CHANDERI & ORGANZA',
      storeName: 'LAVANYA',
      navItems: ['Sarees', 'Kurtas', 'Festive', 'Bespoke'],
      heroEyebrow: 'HANDLOOM HERITAGE',
      heroHeadline: 'Woven for celebration, draped for ease.',
      heroSubhead: 'Artisanal weaves crafted in Varanasi and Chanderi with contemporary silhouettes.',
      heroCta: 'View Festive Edit',
      products: [
        { id: 'lv-1', name: 'Zari Border Chanderi Kurta', category: 'Festive', price: '₹5,400', badge: 'Bestseller' },
        { id: 'lv-2', name: 'Hand-Painted Organza Saree', category: 'Sarees', price: '₹11,200' },
        { id: 'lv-3', name: 'Embroidered Silk Dupatta', category: 'Accessories', price: '₹3,100', compareAtPrice: '₹3,800', badge: 'Limited' },
      ],
    },
  },
  {
    id: 'meridian',
    name: 'Meridian',
    packageName: '@bizzpocket/theme-meridian',
    tagline: 'Botanical skincare & self-care storefront with multi-preset color themes.',
    verticals: ['beauty', 'health', 'general'],
    locales: ['en'],
    budgets: { clientTotalKb: 50, clientPageKb: 30, cssTotalKb: 28, cssPageKb: 18 },
    tokens: {
      colors: {
        primary: '#1C1818',
        primaryForeground: '#FFFFFF',
        accent: '#D4BDAF',
        accentForeground: '#1C1818',
        background: '#ECE2D6',
        surface: '#F4ECE2',
        foreground: '#1C1818',
        muted: '#E3D6C7',
        mutedForeground: '#6B5F55',
        border: '#D5C6B6',
        sale: '#9E3B33',
      },
      fonts: {
        heading: '"Cormorant Garamond", Georgia, serif',
        body: '"Plus Jakarta Sans", system-ui, sans-serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        headingLabel: 'Cormorant Garamond',
        bodyLabel: 'Plus Jakarta Sans',
      },
      radius: { s: '4px', m: '8px', l: '16px' },
    },
    stylePresets: [
      {
        id: 'warm-sand',
        name: 'Warm Sand',
        description: 'Sun-warmed oat linen with charcoal ink',
        swatch: ['#ECE2D6', '#D4BDAF', '#1C1818'],
        colors: { background: '#ECE2D6', surface: '#F4ECE2', accent: '#D4BDAF', primary: '#1C1818', foreground: '#1C1818' },
      },
      {
        id: 'rose-clay',
        name: 'Rose Clay',
        description: 'Soft terracotta rose paper with espresso ink',
        swatch: ['#F2E6E2', '#C9A396', '#2B1E1A'],
        colors: { background: '#F2E6E2', surface: '#FAF3F0', accent: '#C9A396', primary: '#2B1E1A', foreground: '#2B1E1A' },
      },
      {
        id: 'alabaster-sage',
        name: 'Alabaster Sage',
        description: 'Crisp mineral ivory with botanical sage',
        swatch: ['#F3F1EC', '#C8CFC5', '#1F2421'],
        colors: { background: '#F3F1EC', surface: '#FAF9F6', accent: '#C8CFC5', primary: '#1F2421', foreground: '#1F2421' },
      },
    ],
    preview: {
      announcement: 'CLINICAL BOTANICALS — FREE MINI SERUM ON ORDERS OVER $75',
      storeName: 'meridian.',
      navItems: ['Skincare', 'Rituals', 'Ingredients', 'Journal'],
      heroEyebrow: 'DAILY BARRIER CARE',
      heroHeadline: 'Calm, restorative formulas for sensitive skin.',
      heroSubhead: 'Cold-pressed botanical lipids paired with dermatologist-tested actives.',
      heroCta: 'Shop Formulations',
      products: [
        { id: 'mr-1', name: 'Ceramide Barrier Cream', category: 'Moisturizer', price: '$48', badge: 'Top Rated' },
        { id: 'mr-2', name: 'Niacinamide Dew Drops', category: 'Serum', price: '$38' },
        { id: 'mr-3', name: 'Evening Cleansing Balm', category: 'Cleanser', price: '$32', compareAtPrice: '$38', badge: 'Save 15%' },
      ],
    },
  },
  {
    id: 'bloom',
    name: 'Petal Pop Bloom',
    packageName: '@bizzpocket/theme-bloom',
    tagline: 'Playful neo-pop beauty & skincare storefront with rounded pills and bright pink.',
    verticals: ['beauty', 'health', 'general'],
    locales: ['en'],
    budgets: { clientTotalKb: 50, clientPageKb: 30, cssTotalKb: 28, cssPageKb: 18 },
    tokens: {
      colors: {
        primary: '#3A1F3D',
        primaryForeground: '#FFFFFF',
        accent: '#FF5C9D',
        accentForeground: '#FFFFFF',
        background: '#FFFAFC',
        foreground: '#3A1F3D',
        muted: '#FFEEF4',
        mutedForeground: '#86668A',
        border: '#F2D9E5',
        sale: '#E5355F',
      },
      fonts: {
        heading: '"Fredoka", system-ui, sans-serif',
        body: '"Nunito", system-ui, sans-serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        headingLabel: 'Fredoka',
        bodyLabel: 'Nunito',
      },
      radius: { s: '12px', m: '20px', l: '28px' },
    },
    preview: {
      announcement: 'GLOW CLUB: PICK ANY 3 LIP GLAZES FOR $42',
      storeName: 'petal pop!',
      navItems: ['Lip Glaze', 'Cheek Tint', 'Sets', 'Quiz'],
      heroEyebrow: 'JUICY HYDRATION',
      heroHeadline: 'Color that feels like a lip mask.',
      heroSubhead: 'Sheer buildable pigments whipped with squalane and rosehip oil.',
      heroCta: 'Build Your Trio',
      products: [
        { id: 'bl-1', name: 'Peptide Lip Glaze — Berry', category: 'Lips', price: '$18', badge: 'Viral' },
        { id: 'bl-2', name: 'Cloud Dew Blush Stick', category: 'Cheeks', price: '$24' },
        { id: 'bl-3', name: 'Weekend Glow Kit', category: 'Bundles', price: '$42', compareAtPrice: '$54', badge: 'Value' },
      ],
    },
  },
  {
    id: 'satvaveda',
    name: 'Satvaveda',
    packageName: '@bizzpocket/theme-satvaveda',
    tagline: 'Ayurvedic & wellness storefront with native light/dark token pairs.',
    verticals: ['health', 'beauty', 'general'],
    locales: ['en'],
    budgets: { clientTotalKb: 50, clientPageKb: 30, cssTotalKb: 20, cssPageKb: 14 },
    tokens: {
      colors: {
        primary: '#047857',
        primaryForeground: '#FFFFFF',
        accent: '#064E3B',
        accentForeground: '#FCFBF7',
        background: '#FCFBF7',
        foreground: '#242D27',
        muted: '#F8F6F0',
        mutedForeground: '#737C74',
        border: '#DCE9DF',
        sale: '#9C2A2A',
      },
      darkColors: {
        primary: '#F5EBD7',
        primaryForeground: '#1B1408',
        accent: '#D9A856',
        accentForeground: '#15110A',
        background: '#15110A',
        foreground: '#F5EBD7',
        muted: '#221A0F',
        mutedForeground: '#B59E78',
        border: '#3D2E18',
      },
      fonts: {
        heading: '"Cormorant Garamond", Georgia, serif',
        body: '"DM Sans", system-ui, sans-serif',
        mono: '"JetBrains Mono", ui-monospace, monospace',
        headingLabel: 'Cormorant Garamond',
        bodyLabel: 'DM Sans',
      },
      radius: { s: '0.25rem', m: '0.625rem', l: '0.875rem' },
    },
    preview: {
      announcement: 'SMALL-BATCH AYURVEDIC APOTHECARY — LAB TESTED PURITY',
      storeName: 'Satvaveda',
      navItems: ['Formulations', 'Herbs', 'Dosha Guide', 'Story'],
      heroEyebrow: 'ANCIENT WISDOM, EVERYDAY CARE',
      heroHeadline: 'Pure botanical extracts steeped in tradition.',
      heroSubhead: 'Single-origin Ashwagandha, Brahmi, and cold-pressed oils crafted without fillers.',
      heroCta: 'Explore Remedies',
      products: [
        { id: 'sv-1', name: 'Kumkumadi Radiance Elixir', category: 'Facial Oil', price: '₹1,450', badge: 'Pure' },
        { id: 'sv-2', name: 'KSM-66 Ashwagandha Drops', category: 'Adaptogen', price: '₹890' },
        { id: 'sv-3', name: 'Bhringraj Scalp Tonic', category: 'Hair Care', price: '₹760', compareAtPrice: '₹920', badge: 'Save 17%' },
      ],
    },
  },
  {
    id: 'nazraana',
    name: 'Nazraana',
    packageName: '@bizzpocket/theme-nazraana',
    tagline: 'Gifting, cakes, florals & celebration hampers storefront in teal and coral.',
    verticals: ['food', 'handmade', 'home', 'general'],
    locales: ['en', 'hi'],
    budgets: { clientTotalKb: 50, clientPageKb: 30, cssTotalKb: 20, cssPageKb: 14 },
    tokens: {
      colors: {
        primary: '#00828A',
        primaryForeground: '#FFFFFF',
        accent: '#E85D56',
        accentForeground: '#FFFFFF',
        background: '#FCFBF7',
        foreground: '#1F2937',
        muted: '#F5F3EF',
        mutedForeground: '#5A6065',
        border: '#E8E5DF',
      },
      fonts: {
        heading: '"Playfair Display", Georgia, serif',
        body: '"Instrument Sans", system-ui, sans-serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        headingLabel: 'Playfair Display',
        bodyLabel: 'Instrument Sans',
      },
      radius: { s: '4px', m: '10px', l: '16px' },
    },
    preview: {
      announcement: 'SAME-DAY CELEBRATION DELIVERY ACROSS 12 CITIES',
      storeName: 'Nazraana',
      navItems: ['Hampers', 'Artisan Cakes', 'Florals', 'Corporate'],
      heroEyebrow: 'THOUGHTFUL GIFTING',
      heroHeadline: 'Curated hampers for milestones worth remembering.',
      heroSubhead: 'Hand-packed mithai, single-origin chocolates, and fresh blooms with custom notes.',
      heroCta: 'Customize a Hamper',
      products: [
        { id: 'nz-1', name: 'Royal Saffron Celebration Box', category: 'Hampers', price: '₹2,850', badge: 'Popular' },
        { id: 'nz-2', name: 'Rose & Pistachio Tres Leches', category: 'Bakery', price: '₹1,250' },
        { id: 'nz-3', name: 'Brass Diya & Tea Gift Set', category: 'Festive', price: '₹1,950', compareAtPrice: '₹2,300', badge: 'Gift Ready' },
      ],
    },
  },
  {
    id: 'hearth',
    name: 'Hearth & Field',
    packageName: '@bizzpocket/theme-hearth',
    tagline: 'Warm artisanal lifestyle & home goods storefront with soft rounded geometry.',
    verticals: ['home', 'general'],
    locales: ['en'],
    budgets: { clientTotalKb: 50, clientPageKb: 30, cssTotalKb: 28, cssPageKb: 18 },
    tokens: {
      colors: {
        primary: '#3B2A1E',
        primaryForeground: '#F6EFE6',
        accent: '#C4693F',
        accentForeground: '#FFFFFF',
        background: '#F6EFE6',
        foreground: '#3B2A1E',
        muted: '#EFE4D6',
        mutedForeground: '#86705F',
        border: '#E3D5C3',
        sale: '#B0432A',
      },
      fonts: {
        heading: '"Fraunces", Georgia, serif',
        body: '"Nunito", system-ui, sans-serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        headingLabel: 'Fraunces',
        bodyLabel: 'Nunito',
      },
      radius: { s: '14px', m: '22px', l: '32px' },
    },
    preview: {
      announcement: 'AUTUMN TABLEWARE COLLECTION — HAND-TURNED IN SMALL BATCHES',
      storeName: 'Hearth & Field',
      navItems: ['Kitchen', 'Linens', 'Candles', 'About'],
      heroEyebrow: 'SLOW LIVING',
      heroHeadline: 'Warm objects for the everyday table.',
      heroSubhead: 'Stoneware, beeswax tapers, and washed Belgian linen made to age gracefully.',
      heroCta: 'Browse Home Goods',
      products: [
        { id: 'hf-1', name: 'Speckled Stoneware Mug Set', category: 'Tableware', price: '$56', badge: 'Handmade' },
        { id: 'hf-2', name: 'Washed Linen Apron', category: 'Textiles', price: '$64' },
        { id: 'hf-3', name: 'Cedar & Fig Beeswax Candle', category: 'Home', price: '$28', compareAtPrice: '$34', badge: 'Seasonal' },
      ],
    },
  },
  {
    id: 'terra',
    name: 'Terra & Kiln',
    packageName: '@bizzpocket/theme-terra',
    tagline: 'Earthy ceramics & textiles storefront with crisp 0px corners and editorial serif.',
    verticals: ['home', 'general'],
    locales: ['en'],
    budgets: { clientTotalKb: 50, clientPageKb: 30, cssTotalKb: 28, cssPageKb: 18 },
    tokens: {
      colors: {
        primary: '#2A2420',
        primaryForeground: '#F4ECE0',
        accent: '#9E6240',
        accentForeground: '#F4ECE0',
        background: '#EFE6DA',
        foreground: '#2A2420',
        muted: '#E6DACB',
        mutedForeground: '#6E6359',
        border: '#D4C7B8',
        sale: '#A8382B',
      },
      fonts: {
        heading: '"Playfair Display", Georgia, serif',
        body: '"Libre Franklin", system-ui, sans-serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        headingLabel: 'Playfair Display',
        bodyLabel: 'Libre Franklin',
      },
      radius: { s: '0px', m: '0px', l: '0px' },
    },
    preview: {
      announcement: 'KILN FIRING NO. 14 — NUMBERED VESSELS NOW AVAILABLE',
      storeName: 'TERRA & KILN',
      navItems: ['Ceramics', 'Vessels', 'Textiles', 'Studio'],
      heroEyebrow: 'STUDIO CERAMICS',
      heroHeadline: 'Wheel-thrown forms glazed in raw mineral ash.',
      heroSubhead: 'Each vessel carries subtle kiln variation from wood-fired reduction batches.',
      heroCta: 'Explore Firing 14',
      products: [
        { id: 'tr-1', name: 'Ash-Glazed Pouring Pitcher', category: 'Ceramics', price: '$92', badge: '1 of 12' },
        { id: 'tr-2', name: 'Fluted Terracotta Planter', category: 'Studio', price: '$68' },
        { id: 'tr-3', name: 'Handloom Cotton Throw', category: 'Textiles', price: '$115', compareAtPrice: '$135', badge: 'Archive' },
      ],
    },
  },
  {
    id: 'petal',
    name: 'Petal & Stem',
    packageName: '@bizzpocket/theme-petal',
    tagline: 'Floral & botanical storefront pairing deep plum ink with dusty rose.',
    verticals: ['beauty', 'health', 'general'],
    locales: ['en'],
    budgets: { clientTotalKb: 50, clientPageKb: 30, cssTotalKb: 28, cssPageKb: 18 },
    tokens: {
      colors: {
        primary: '#3B1D34',
        primaryForeground: '#FBF6F1',
        accent: '#C4837A',
        accentForeground: '#FBF6F1',
        background: '#FBF6F1',
        foreground: '#3B1D34',
        muted: '#F5E6E1',
        mutedForeground: '#8A7282',
        border: '#EAD8D3',
        sale: '#A8364B',
      },
      fonts: {
        heading: '"Cormorant Garamond", Georgia, serif',
        body: '"Mulish", system-ui, sans-serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        headingLabel: 'Cormorant',
        bodyLabel: 'Mulish',
      },
      radius: { s: '10px', m: '14px', l: '24px' },
    },
    preview: {
      announcement: 'SEASONAL STEM SUBSCRIPTIONS — DELIVERED EVERY FRIDAY',
      storeName: 'Petal & Stem',
      navItems: ['Bouquets', 'Dried Stems', 'Subscriptions', 'Care'],
      heroEyebrow: 'BOTANICAL STUDIO',
      heroHeadline: 'Field-cut arrangements styled by season.',
      heroSubhead: 'Locally grown ranunculus, garden roses, and eucalyptus wrapped in kraft.',
      heroCta: 'Order Bouquets',
      products: [
        { id: 'pt-1', name: 'Blush Ranunculus Bouquet', category: 'Fresh Stems', price: '$65', badge: 'In Season' },
        { id: 'pt-2', name: 'Preserved Meadow Bundle', category: 'Dried', price: '$48' },
        { id: 'pt-3', name: 'Ceramic Bud Vase Trio', category: 'Vases', price: '$54', compareAtPrice: '$62', badge: 'Set' },
      ],
    },
  },
  {
    id: 'clothing-store',
    name: 'Clothing Store',
    packageName: '@bizzpocket/theme-clothing-store',
    tagline: 'Reference BizzPocket storefront theme built for fast multi-locale fashion catalogs.',
    verticals: ['fashion', 'general'],
    locales: ['en', 'hi'],
    budgets: { clientTotalKb: 50, clientPageKb: 30, cssTotalKb: 20, cssPageKb: 14 },
    tokens: {
      colors: {
        primary: '#181615',
        primaryForeground: '#FAF8F5',
        accent: '#9E7244',
        accentForeground: '#FFFFFF',
        background: '#FAF8F5',
        foreground: '#181615',
        muted: '#F3EFEA',
        mutedForeground: '#6E6962',
        border: '#E5E0D8',
      },
      fonts: {
        heading: '"Plus Jakarta Sans", system-ui, sans-serif',
        body: '"Plus Jakarta Sans", system-ui, sans-serif',
        mono: 'ui-monospace, SFMono-Regular, Menlo, monospace',
        headingLabel: 'Plus Jakarta Sans',
        bodyLabel: 'Plus Jakarta Sans',
      },
      radius: { s: '0px', m: '0px', l: '0px' },
    },
    preview: {
      announcement: 'ESSENTIAL WARDROBE — FREE RETURNS WITHIN 14 DAYS',
      storeName: 'ATELIER CORE',
      navItems: ['New In', 'Men', 'Women', 'Essentials'],
      heroEyebrow: 'REFERENCE THEME',
      heroHeadline: 'Clean catalog architecture built for conversion.',
      heroSubhead: 'Modular block layouts, bilingual en/hi support, and a sub-20KB CSS footprint.',
      heroCta: 'Shop Essentials',
      products: [
        { id: 'cs-1', name: 'Supima Cotton Crewneck', category: 'Essentials', price: '₹1,499', badge: 'Core' },
        { id: 'cs-2', name: 'Relaxed Linen Overshirt', category: 'Outerwear', price: '₹2,799' },
        { id: 'cs-3', name: 'Tailored Chino Trouser', category: 'Bottoms', price: '₹2,299', compareAtPrice: '₹2,799', badge: 'Save 18%' },
      ],
    },
  },
];
