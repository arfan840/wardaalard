export type HandlingType = 'Ambient / Dry Goods' | 'Chilled / Frozen Enquiry';

export interface ProductCategory {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  featured: boolean;
  isRealMedia: boolean;
  handlingType: HandlingType;
  packFormats?: string;
  summary: string;
  detailedDescription: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  galleryImages?: { src: string; alt: string; caption: string }[];
  enquiryOption: string;
  enquiryTypeOption: string;
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products', to: '/products' },
  { label: 'Distribution', to: '/distribution' },
  { label: 'Quality & Standards', to: '/quality-standards' },
  { label: 'Contact Us', to: '/contact' },
] as const;

export const productCategories: ProductCategory[] = [
  // --- FEATURED CORE PRODUCTS (Backed by real client media in pics/) ---
  {
    id: 'dates',
    slug: 'dates',
    title: 'Bulk & Emirati Dates',
    shortTitle: 'Dates',
    featured: true,
    isRealMedia: true,
    handlingType: 'Ambient / Dry Goods',
    packFormats: '5 kg lined bulk cartons · Natural Emirati & premium grades',
    summary:
      'Wholesale distribution of hand-packed glossy bulk dates and Natural Emirati dates in lined 5 kg export-ready cartons.',
    detailedDescription:
      'We supply commercial buyers with carefully packed bulk dates suited to wholesalers, supermarkets, hospitality kitchens, and regional trading partners. Available varieties and carton counts—including Natural Emirati dates and lined 5 kg premium boxes—are confirmed directly on enquiry.',
    highlights: [
      'Clean food-grade poly-lined 5 kg bulk cartons',
      'Orderly row-packed and loose wholesale formats',
      'Suitable for retail repackaging, hospitality & trade',
      'Current crop varieties and stock confirmed upon enquiry',
    ],
    image: '/images/prod-dates-packed.jpg',
    imageAlt: 'Hand-packed glossy bulk dates arranged neatly inside a lined wholesale carton',
    galleryImages: [
      {
        src: '/images/prod-dates-cartons.jpg',
        alt: 'Twin open 5 kg cartons of bulk dates with stacked wholesale boxes',
        caption: 'Open 5 kg wholesale cartons ready for trade distribution',
      },
      {
        src: '/images/prod-dates-emirati.jpg',
        alt: 'Stacked 5 kg cartons of Saad Al Foah Natural Emirati Dates',
        caption: 'Natural Emirati dates in 5 kg bulk trade cartons',
      },
      {
        src: '/images/prod-dates-loose.jpg',
        alt: 'Open red 5 kg bulk carton of dark dates',
        caption: 'Loose-packed 5 kg bulk carton format',
      },
    ],
    enquiryOption: 'Dates',
    enquiryTypeOption: 'Wholesale Distribution',
  },
  {
    id: 'tomato-paste',
    slug: 'tomato-paste',
    title: 'Tomato Paste',
    shortTitle: 'Tomato Paste',
    featured: true,
    isRealMedia: true,
    handlingType: 'Ambient / Dry Goods',
    packFormats: 'Tins & glass jars · Commercial carton cases',
    summary:
      'Concentrated tomato paste supplied in commercial tin cans and glass jars for wholesale, retail, and foodservice trade.',
    detailedDescription:
      'Concentrated tomato paste is a fast-moving kitchen essential across regional retail and HoReCa channels. We handle wholesale enquiries for tin and glass-jar formats (including Nansa tomato paste shown here and comparable Brix 28–30% specifications) packed in trade-ready master cartons.',
    highlights: [
      'Available in retail-ready tin cans and glass jars',
      'Rich concentrated specifications suited to foodservice & retail',
      'Sealed commercial cartons for dependable transport',
      'Active brands, weights (400 g / 800 g / bulk) & MOQ confirmed on request',
    ],
    image: '/images/prod-tomato-paste.jpg',
    imageAlt: 'Nansa concentrated tomato paste in tin can and glass jar formats',
    enquiryOption: 'Tomato Paste',
    enquiryTypeOption: 'Wholesale Distribution',
  },
  {
    id: 'pasta',
    slug: 'pasta-spaghetti',
    title: 'Pasta & Spaghetti',
    shortTitle: 'Pasta & Spaghetti',
    featured: true,
    isRealMedia: true,
    handlingType: 'Ambient / Dry Goods',
    packFormats: '500 g & 1 kg packs · Master cartons',
    summary:
      'Durum wheat spaghetti and penne rigate supplied in 500 g and 1 kg wholesale packs from established regional and Turkish producers.',
    detailedDescription:
      'From everyday spaghetti to penne rigate, our dry pasta distribution supports supermarkets, catering suppliers, and bulk food traders. Enquiries cover 500 g and 1 kg packs (including Arbella 100% durum wheat pasta and UAE-manufactured options) with clear batch and expiry visibility.',
    highlights: [
      '500 g and 1 kg retail & wholesale pack formats',
      'Spaghetti, Penne Rigate & core dry pasta shapes',
      'Clear production and best-before batch markings',
      'Master carton palletization for smooth wholesale dispatch',
    ],
    image: '/images/prod-pasta-arbella.jpg',
    imageAlt: 'Arbella 100 percent durum wheat spaghetti pack for wholesale distribution',
    galleryImages: [
      {
        src: '/images/prod-pasta-penne.jpg',
        alt: 'Arbella Penne Rigate 500 g pack showing clear date and barcode labeling',
        caption: '500 g Penne Rigate with clear batch & best-before date',
      },
      {
        src: '/images/prod-pasta-uae.jpg',
        alt: 'UAE-made Angelina Pasta Bella spaghetti packs arranged inside wholesale box',
        caption: 'UAE-produced spaghetti in shelf-ready wholesale cartons',
      },
    ],
    enquiryOption: 'Pasta & Spaghetti',
    enquiryTypeOption: 'Wholesale Distribution',
  },
  {
    id: 'meat',
    slug: 'meat',
    title: 'Meat Supply',
    shortTitle: 'Meat',
    featured: true,
    isRealMedia: false,
    handlingType: 'Chilled / Frozen Enquiry',
    packFormats: 'Wholesale cartons & carcass enquiries · Confirmed on request',
    summary:
      'Commercial wholesale meat supply enquiries requiring verified chilled or frozen handling and strict cold-chain coordination.',
    detailedDescription:
      'Warda Al Ard Trading LLC handles commercial enquiries for wholesale meat distribution across the UAE and regional trade channels. Because meat demands verified temperature-controlled storage and transport, origin, cut specifications, Halal documentation, and cold-chain availability are confirmed directly prior to commitment.',
    highlights: [
      'Dedicated chilled or frozen logistics confirmed per order',
      'Strictly separated from ambient dry commodity lines',
      'Commercial B2B volume supply & trade documentation review',
      'Availability, origins & specifications verified upon enquiry',
    ],
    image: '/images/cat-meat.jpg',
    imageAlt: 'Clean commercial refrigerated room holding wholesale meat cartons (illustrative image)',
    enquiryOption: 'Meat',
    enquiryTypeOption: 'Bulk Commodity Supply',
  },

  // --- ADDITIONAL ESSENTIAL COMMODITY RANGE (Wholesale Enquiry Portfolio) ---
  {
    id: 'rice',
    slug: 'rice',
    title: 'Rice & Grains',
    shortTitle: 'Rice',
    featured: false,
    isRealMedia: false,
    handlingType: 'Ambient / Dry Goods',
    packFormats: 'Bulk sacks & commercial pallet loads',
    summary:
      'Wholesale sourcing and distribution enquiries for bagged rice and essential grain commodities.',
    detailedDescription:
      'Rice is a cornerstone staple for retail chains, catering groups, and export buyers. Contact us to discuss preferred grain varieties, pack sizes, bag quantities, and delivery schedules.',
    highlights: [
      'Commercial sack & bulk palletized trade enquiries',
      'Clean, elevated dry warehousing prior to dispatch',
      'Batch-tracked inventory for orderly rotation',
      'Available varieties and pricing confirmed on request',
    ],
    image: '/images/cat-rice.jpg',
    imageAlt: 'Organized bulk rice sacks stacked on commercial pallets (illustrative image)',
    enquiryOption: 'Rice',
    enquiryTypeOption: 'Bulk Commodity Supply',
  },
  {
    id: 'flour',
    slug: 'flour',
    title: 'Flour',
    shortTitle: 'Flour',
    featured: false,
    isRealMedia: false,
    handlingType: 'Ambient / Dry Goods',
    packFormats: 'Wholesale bags & trade cartons',
    summary:
      'Bulk flour supply enquiries for bakeries, foodservice kitchens, and commercial distributors.',
    detailedDescription:
      'We welcome B2B enquiries for bagged flour handled in clean, odor-free dry warehouse environments and dispatched on tidy pallets to help preserve bag integrity.',
    highlights: [
      'Dry, odor-free indoor storage & handling',
      'Orderly pallet stacking to reduce torn-bag loss',
      'Suitable for bakery, catering & wholesale enquiries',
      'Active specs & MOQ confirmed directly',
    ],
    image: '/images/cat-flour.jpg',
    imageAlt: 'Neatly stacked flour sacks on warehouse pallets (illustrative image)',
    enquiryOption: 'Flour',
    enquiryTypeOption: 'Bulk Commodity Supply',
  },
  {
    id: 'sugar',
    slug: 'sugar',
    title: 'Sugar',
    shortTitle: 'Sugar',
    featured: false,
    isRealMedia: false,
    handlingType: 'Ambient / Dry Goods',
    packFormats: 'Bulk bags & commercial consignments',
    summary:
      'Wholesale sugar enquiries supporting commercial buyers, repackers, and food trade partners.',
    detailedDescription:
      'Bulk sugar demands dry indoor protection and steady stack alignment. Reach out to our team with your volume and delivery destination to verify current supply options.',
    highlights: [
      'Protected from moisture and direct sunlight',
      'Wrapped commercial pallets for safe transit',
      'Structured lot identification by arrival batch',
      'Availability confirmed upon enquiry',
    ],
    image: '/images/cat-sugar.jpg',
    imageAlt: 'Palletized white bulk sugar bags in clean warehouse (illustrative image)',
    enquiryOption: 'Sugar',
    enquiryTypeOption: 'Bulk Commodity Supply',
  },
  {
    id: 'oil',
    slug: 'cooking-oil',
    title: 'Cooking Oil',
    shortTitle: 'Cooking Oil',
    featured: false,
    isRealMedia: false,
    handlingType: 'Ambient / Dry Goods',
    packFormats: 'Cartons, jerrycans & bulk drums',
    summary:
      'Commercial edible oil supply enquiries in retail cartons, catering jerrycans, and bulk drums.',
    detailedDescription:
      'Edible cooking oils are stored upright in shaded indoor environments and carefully loaded to avoid leaks or container denting during regional distribution.',
    highlights: [
      'Upright palletization of jerrycans, drums & cartons',
      'Stored indoors away from direct sun exposure',
      'Spill-conscious loading and unloading care',
      'Oil types & packaging confirmed per enquiry',
    ],
    image: '/images/cat-oil.jpg',
    imageAlt: 'Edible cooking oil containers arranged on industrial pallets (illustrative image)',
    enquiryOption: 'Cooking Oil',
    enquiryTypeOption: 'Bulk Commodity Supply',
  },
  {
    id: 'dairy',
    slug: 'milk-and-dairy',
    title: 'Milk & Dairy',
    shortTitle: 'Milk & Dairy',
    featured: false,
    isRealMedia: false,
    handlingType: 'Chilled / Frozen Enquiry',
    packFormats: 'UHT ambient & chilled trade enquiries',
    summary:
      'Commercial enquiries for milk and dairy products clearly separating ambient UHT from chilled requirements.',
    detailedDescription:
      'Share whether your requirement is shelf-stable UHT milk or chilled dairy products so our team can confirm suitable handling, availability, and delivery terms accurately.',
    highlights: [
      'Clear separation between UHT ambient and chilled stock',
      'Orderly carton and crate handling',
      'Temperature-controlled capability confirmed per order',
      'Trade supply terms discussed on enquiry',
    ],
    image: '/images/cat-dairy.jpg',
    imageAlt: 'Commercial dairy crates and milk cartons in clean storage (illustrative image)',
    enquiryOption: 'Milk & Dairy',
    enquiryTypeOption: 'Bulk Commodity Supply',
  },
  {
    id: 'beverages',
    slug: 'non-alcoholic-beverages',
    title: 'Non-Alcoholic Beverages',
    shortTitle: 'Beverages',
    featured: false,
    isRealMedia: false,
    handlingType: 'Ambient / Dry Goods',
    packFormats: 'Wholesale cases & shrink-wrapped pallets',
    summary:
      'Bulk supply enquiries for bottled water, juices, soft drinks, and strictly non-alcoholic beverages.',
    detailedDescription:
      'We support commercial enquiries for shrink-wrapped beverage pallets stored cleanly indoors away from direct sunlight and dispatched for wholesale and hospitality trade.',
    highlights: [
      'Strictly non-alcoholic beverage portfolio',
      'Bottled water, juices & soft drink cartons',
      'Shaded indoor warehouse placement',
      'Current stock & MOQ confirmed on request',
    ],
    image: '/images/cat-beverages.jpg',
    imageAlt: 'Wholesale pallets of bottled water and beverage cartons (illustrative image)',
    enquiryOption: 'Non-Alcoholic Beverages',
    enquiryTypeOption: 'Bulk Commodity Supply',
  },
];

export const operationVideos = [
  {
    id: 'dates-packing',
    title: 'Bulk Dates Packing & Selection',
    description:
      'Close-up look at hygienic hand-packing of glossy dark dates into food-grade poly-lined wholesale cartons.',
    src: '/media/dates-packing.mp4',
    poster: '/images/prod-dates-packed.jpg',
    tag: 'Wholesale Dates',
  },
  {
    id: 'tomato-line',
    title: 'Tomato Paste Filling & Canning Line',
    description:
      'Production-line handling and seaming of concentrated tomato paste tins prior to wholesale packing and distribution.',
    src: '/media/tomato-paste-line.mp4',
    poster: '/images/prod-tomato-paste.jpg',
    tag: 'Tomato Paste',
  },
] as const;

export const whyChooseUs = [
  {
    title: 'Reliable Sourcing Network',
    description:
      'We focus on sourcing fast-moving, dependable food staples suited to commercial buyers, retailers, and regional traders.',
    icon: 'globe' as const,
  },
  {
    title: 'Quality-Focused Handling',
    description:
      'From carton inspection and batch-date visibility to clean palletization, we treat every food consignment with care.',
    icon: 'shield' as const,
  },
  {
    title: 'Flexible Wholesale Supply',
    description:
      'Whether enquiring for carton orders, mixed pallets, or bulk container loads, we confirm practical supply terms transparently.',
    icon: 'truck' as const,
  },
  {
    title: 'Dedicated Trade Support',
    description:
      'Clear communication, honest availability confirmation, and responsive coordination from first RFQ to dispatch.',
    icon: 'users' as const,
  },
];

export const coreValues = [
  {
    title: 'Integrity & Transparency',
    description:
      'We communicate clearly about stock availability, product origins, shelf life, and commercial terms so buyers can plan confidently.',
  },
  {
    title: 'Product Quality & Care',
    description:
      'Food commodities deserve spotless handling, sealed packaging, and responsible storage at every step of distribution.',
  },
  {
    title: 'Operational Dependability',
    description:
      'Organized warehousing, clear carton counts, and attentive dispatch planning keep commercial supply chains running smoothly.',
  },
  {
    title: 'Long-Term Partnerships',
    description:
      'We build lasting relationships with wholesalers, retailers, and suppliers through consistent professionalism and trust.',
  },
];

export const qualityPillars = [
  {
    title: 'Batch & Shelf-Life Visibility',
    description:
      'Checking outer cartons, production dates, and best-before markings helps wholesale buyers receive stock with dependable remaining shelf life.',
    points: [
      'Attention to clearly printed production & expiry dates',
      'Orderly grouping by batch and arrival sequence',
      'Support for FIFO-minded stock rotation before dispatch',
    ],
    icon: 'clipboardCheck' as const,
  },
  {
    title: 'Food Hygiene & Clean Handling',
    description:
      'Maintaining clean packing surfaces, tidy aisles, and hygienic pallets is essential when handling food products for trade.',
    points: [
      'Routine housekeeping of storage and staging zones',
      'Elevated pallet placement off floor level',
      'Food-grade liners and gloved care where manual packing applies',
    ],
    icon: 'sparkles' as const,
  },
  {
    title: 'Packaging Integrity',
    description:
      'Careful handling protects cartons, tins, glass jars, and dry sacks from dents, tears, and leakage during storage and transit.',
    points: [
      'Stable stack alignment and protective shrink-wrapping',
      'Visual condition check of outer cartons before loading',
      'Dedicated handling care for glass jars and bagged staples',
    ],
    icon: 'packageCheck' as const,
  },
  {
    title: 'Dry vs. Chilled Separation',
    description:
      'Shelf-stable dry goods and temperature-sensitive items require distinct storage conditions and transport planning.',
    points: [
      'Ambient indoor protection for dates, pasta, paste, oil & grains',
      'Strict separation from chilled or frozen meat and dairy enquiries',
      'Cold-chain capability verified directly before order commitment',
    ],
    icon: 'warehouse' as const,
  },
  {
    title: 'Transparent Sourcing',
    description:
      'Honest product details—including origin, net weight, brand, and pack format—allow B2B buyers to evaluate items accurately.',
    points: [
      'Clear communication of pack sizes (e.g., 5 kg cartons, 500 g / 1 kg packs)',
      'Confirmed product specs and availability upon quotation',
      'No unverified claims or invented certification seals',
    ],
    icon: 'layoutGrid' as const,
  },
  {
    title: 'Responsible Inventory Coordination',
    description:
      'Clear documentation and structured communication from quotation through dispatch reduce delays for commercial partners.',
    points: [
      'Order summary verification prior to loading',
      'Logical staging by customer consignment',
      'Direct WhatsApp & email coordination with buyers',
    ],
    icon: 'fileSpreadsheet' as const,
  },
];

export const enquiryTypeOptions = [
  'Wholesale Distribution',
  'Bulk Commodity Supply',
  'Export / Container Enquiry',
  'Warehousing & Logistics',
  'Other',
] as const;

export const productCategoryOptions = [
  'Dates',
  'Tomato Paste',
  'Pasta & Spaghetti',
  'Meat',
  'Rice',
  'Flour',
  'Sugar',
  'Cooking Oil',
  'Milk & Dairy',
  'Non-Alcoholic Beverages',
  'Mixed / Multiple Categories',
  'Other',
] as const;
