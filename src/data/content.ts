export type StorageType = 'Dry Storage' | 'Temperature-Controlled Enquiry';

export interface StorageCategory {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  storageType: StorageType;
  summary: string;
  detailedDescription: string;
  considerations: string[];
  image: string;
  imageAlt: string;
  enquiryOption: string;
  storageRequirementOption: string;
}

export const navLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Storage Solutions', to: '/storage-solutions' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Quality & Standards', to: '/quality-standards' },
  { label: 'Contact Us', to: '/contact' },
] as const;

export const storageCategories: StorageCategory[] = [
  {
    id: 'rice',
    slug: 'rice-storage',
    title: 'Rice Storage',
    shortTitle: 'Rice',
    storageType: 'Dry Storage',
    summary:
      'Organized warehousing for bagged and bulk rice commodities with clean, palletized dry storage practices.',
    detailedDescription:
      'Rice requires clean, dry, elevated pallet storage and orderly aisle management to help protect sacks from moisture, dust, and handling damage. Our rice storage enquiries focus on practical dry warehousing arrangements suited to commercial consignments.',
    considerations: [
      'Elevated pallet stacking off floor level',
      'Clean, well-organized dry storage bays',
      'Structured lot identification for orderly rotation',
      'Careful bag handling to preserve packaging integrity',
    ],
    image: '/images/cat-rice.jpg',
    imageAlt:
      'Organized bulk rice bags stacked neatly on commercial pallets inside a clean dry food storage warehouse (illustrative image)',
    enquiryOption: 'Rice',
    storageRequirementOption: 'Dry Food Storage',
  },
  {
    id: 'flour',
    slug: 'flour-storage',
    title: 'Flour Storage',
    shortTitle: 'Flour',
    storageType: 'Dry Storage',
    summary:
      'Dedicated dry food storage arrangements designed for orderly stacking and careful handling of bagged flour.',
    detailedDescription:
      'Flour is sensitive to dampness, strong odors, and improper stacking. We emphasize clean, segregated dry warehousing practices and tidy palletization to support commercial flour storage enquiries across the UAE.',
    considerations: [
      'Clean, odor-free dry warehouse surroundings',
      'Orderly palletized arrangement for safe access',
      'Responsible handling to minimize torn sacks and spillage',
      'Clear separation from strong-scented goods',
    ],
    image: '/images/cat-flour.jpg',
    imageAlt:
      'Neatly stacked plain flour sacks on hygienic warehouse pallets in a bright dry storage aisle (illustrative image)',
    enquiryOption: 'Flour',
    storageRequirementOption: 'Dry Food Storage',
  },
  {
    id: 'sugar',
    slug: 'sugar-storage',
    title: 'Sugar Storage',
    shortTitle: 'Sugar',
    storageType: 'Dry Storage',
    summary:
      'Structured storage for bulk sugar bags and commercial consignments in neat, clean warehouse environments.',
    detailedDescription:
      'Proper dry storage is essential to help prevent clumping and protect sugar packaging from environmental exposure. Warda Al Ard Trading LLC supports commercial discussions for orderly sugar storage solutions tailored to business requirements.',
    considerations: [
      'Dry, tidy pallet-based commodity bays',
      'Consistent aisle clearance for safe loading and unloading',
      'Protective wrapping and stable stack alignment',
      'Organized stock tracking by arrival batch',
    ],
    image: '/images/cat-sugar.jpg',
    imageAlt:
      'Tightly palletized white bulk sugar bags organized on heavy-duty metal warehouse racking (illustrative image)',
    enquiryOption: 'Sugar',
    storageRequirementOption: 'Dry Food Storage',
  },
  {
    id: 'meat',
    slug: 'meat-storage',
    title: 'Meat Storage',
    shortTitle: 'Meat',
    storageType: 'Temperature-Controlled Enquiry',
    summary:
      'Enquiries for meat warehousing requiring dedicated temperature-controlled environments — availability confirmed upon request.',
    detailedDescription:
      'Unlike dry commodities, meat requires dedicated refrigerated or frozen environments and strict hygienic handling. Availability, specifications, and facility suitability for meat storage are discussed and confirmed directly upon enquiry.',
    considerations: [
      'Requires verified refrigerated or frozen infrastructure',
      'Strictly separated from dry food commodities',
      'Sealed, food-grade wholesale packaging practices',
      'Facility specifications confirmed prior to commitment',
    ],
    image: '/images/cat-meat.jpg',
    imageAlt:
      'Spotless commercial refrigerated storage room with sealed wholesale meat cartons on stainless steel shelving (illustrative image)',
    enquiryOption: 'Meat',
    storageRequirementOption: 'Refrigerated Storage',
  },
  {
    id: 'dairy',
    slug: 'milk-and-dairy-storage',
    title: 'Milk & Dairy Storage',
    shortTitle: 'Milk & Dairy',
    storageType: 'Temperature-Controlled Enquiry',
    summary:
      'Storage enquiries for milk and dairy products suited to appropriate temperature-controlled settings upon confirmation.',
    detailedDescription:
      'Dairy products demand clean, temperature-appropriate storage depending on whether goods are shelf-stable or chilled. Reach out to our team to review your specific dairy product type and verify suitable storage options.',
    considerations: [
      'Distinction between ambient UHT and chilled dairy needs',
      'Clean, well-kept storage zones away from direct heat',
      'Orderly crate and carton stacking for easy rotation',
      'Specific chilled capability confirmed upon enquiry',
    ],
    image: '/images/cat-dairy.jpg',
    imageAlt:
      'Organized commercial dairy crates and sealed milk cartons in a clean chilled warehouse environment (illustrative image)',
    enquiryOption: 'Milk & Dairy',
    storageRequirementOption: 'Refrigerated Storage',
  },
  {
    id: 'oil',
    slug: 'cooking-oil-storage',
    title: 'Cooking Oil Storage',
    shortTitle: 'Cooking Oil',
    storageType: 'Dry Storage',
    summary:
      'Organized warehousing for edible cooking oil containers, drums, and cartons with stable pallet arrangements.',
    detailedDescription:
      'Edible oils benefit from clean, shaded, well-organized storage away from excessive heat and direct sunlight. We emphasize upright container stability, spill-conscious handling, and structured warehouse layouts.',
    considerations: [
      'Upright palletization of jerrycans, drums, and cartons',
      'Shaded indoor warehouse placement away from direct sunlight',
      'Careful handling to prevent leaks or container denting',
      'Clear aisle spacing for safe forklift movement',
    ],
    image: '/images/cat-oil.jpg',
    imageAlt:
      'Edible cooking oil containers and cartons neatly stacked on heavy-duty industrial pallets (illustrative image)',
    enquiryOption: 'Cooking Oil',
    storageRequirementOption: 'Dry Food Storage',
  },
  {
    id: 'beverages',
    slug: 'non-alcoholic-beverage-storage',
    title: 'Non-Alcoholic Beverage Storage',
    shortTitle: 'Beverages',
    storageType: 'Dry Storage',
    summary:
      'Orderly commercial storage for bottled water, juices, soft drinks, and other non-alcoholic beverage stock.',
    detailedDescription:
      'High-volume beverage cartons and bottled water pallets require strong floor organization, balanced stack heights, and clean indoor storage away from harsh sunlight. Contact us to discuss commercial beverage warehousing enquiries.',
    considerations: [
      'Structured stacking for bottled water, juice, and soft drinks',
      'Clean indoor environment protected from direct sun exposure',
      'Easy pallet access for efficient commercial dispatch',
      'Strictly non-alcoholic beverage product focus',
    ],
    image: '/images/cat-beverages.jpg',
    imageAlt:
      'Shrink-wrapped wholesale pallets of bottled water and non-alcoholic beverage cartons on organized warehouse racking (illustrative image)',
    enquiryOption: 'Non-Alcoholic Beverages',
    storageRequirementOption: 'Dry Food Storage',
  },
];

export const whyChooseUs = [
  {
    title: 'Quality-Focused Storage',
    description:
      'Every storage decision centers on protecting packaging integrity, maintaining cleanliness, and respecting the nature of food commodities.',
    icon: 'shield' as const,
  },
  {
    title: 'Organized Storage Management',
    description:
      'Clear aisle layouts, elevated palletization, and methodical batch separation help keep commercial inventory orderly and easy to access.',
    icon: 'layers' as const,
  },
  {
    title: 'Reliable Business Approach',
    description:
      'We believe in transparent communication, honest capability confirmation, and dependable follow-through on every commercial enquiry.',
    icon: 'handshake' as const,
  },
  {
    title: 'Customer-Focused Service',
    description:
      'From initial requirement reviews to ongoing coordination, our team works closely with businesses to align storage plans with real needs.',
    icon: 'users' as const,
  },
];

export const coreValues = [
  {
    title: 'Integrity & Transparency',
    description:
      'We communicate clearly about storage suitability, capabilities, and terms so partners can plan with confidence.',
  },
  {
    title: 'Cleanliness & Care',
    description:
      'Food commodities deserve spotless surroundings and respectful handling from arrival through storage and dispatch.',
  },
  {
    title: 'Operational Order',
    description:
      'Structured warehouse zoning, neat pallet stacking, and clear documentation minimize disruption and protect goods.',
  },
  {
    title: 'Long-Term Partnerships',
    description:
      'We focus on steady, trustworthy business relationships built through consistent professionalism.',
  },
];

export const qualityPillars = [
  {
    title: 'Food Hygiene',
    description:
      'Maintaining clean warehouse surfaces, tidy aisles, and hygienic pallet environments is fundamental to responsible food storage.',
    points: [
      'Routine housekeeping of floors, racking, and access lanes',
      'Awareness of cleanliness around incoming and outgoing stock',
      'Keeping stored commodities elevated on suitable pallets',
    ],
    icon: 'sparkles' as const,
  },
  {
    title: 'Proper Storage Practices',
    description:
      'Recognizing that dry commodities, oils, beverages, and perishable goods each require different environments and handling care.',
    points: [
      'Clear separation between dry storage and temperature-sensitive needs',
      'Indoor protection from direct sunlight and dust',
      'Honest verification before accepting temperature-critical products',
    ],
    icon: 'warehouse' as const,
  },
  {
    title: 'Product Handling',
    description:
      'Careful manual and equipment-assisted movement reduces packaging damage, leaks, and unnecessary commodity loss.',
    points: [
      'Stable stack alignment and secure shrink-wrapping practices',
      'Respectful handling of sacks, cartons, drums, and crates',
      'Clear aisle spacing to support safe loading and unloading',
    ],
    icon: 'packageCheck' as const,
  },
  {
    title: 'Storage Organization',
    description:
      'An orderly warehouse supports visibility, safer working conditions, and smoother commercial stock coordination.',
    points: [
      'Logical zoning by product category and packaging type',
      'Uncluttered walkways and clearly defined staging spaces',
      'Structured arrangement of pallets for efficient retrieval',
    ],
    icon: 'layoutGrid' as const,
  },
  {
    title: 'Quality-Conscious Operations',
    description:
      'Attention to detail at receiving, placement, and dispatch helps safeguard product condition throughout the storage period.',
    points: [
      'Visual condition awareness of outer packaging on arrival',
      'Consistent separation of non-compatible or strong-scented goods',
      'Prompt communication if packaging concerns are observed',
    ],
    icon: 'clipboardCheck' as const,
  },
  {
    title: 'Responsible Inventory Management',
    description:
      'Clear record-keeping and practical stock rotation help commercial clients maintain dependable visibility over stored commodities.',
    points: [
      'Orderly grouping by batch or arrival sequence',
      'Support for FIFO-minded stock coordination',
      'Clear enquiry-to-dispatch communication with client teams',
    ],
    icon: 'fileSpreadsheet' as const,
  },
];

export const storageRequirementOptions = [
  'Dry Food Storage',
  'Refrigerated Storage',
  'Frozen Storage',
  'General Food Storage',
  'Other',
] as const;

export const productCategoryOptions = [
  'Rice',
  'Flour',
  'Sugar',
  'Meat',
  'Milk & Dairy',
  'Cooking Oil',
  'Non-Alcoholic Beverages',
  'Other',
] as const;
