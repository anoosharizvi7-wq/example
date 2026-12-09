export type ScentFamily = 'Woody & Amber' | 'Floral & Citrus' | 'Botanical' | 'Gourmand';

export type CategoryFilter =
  | 'All'
  | 'Candles'
  | 'Gift Sets'
  | 'Festive'
  | 'Sculptural'
  | 'Premium Gift'
  | 'Bath & Body';

export interface FragranceNotes {
  top: string;
  heart: string;
  base: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  collection: string;
  scentFamily: ScentFamily;
  price: number;
  weight: string;
  burnTime: string;
  waxType: string;
  wickType: string;
  notes: FragranceNotes;
  description: string;
  careTip: string;
  image: string;
  imagePosition?: string;
  isFeatured?: boolean;
  isGiftSet?: boolean;
  isFestive?: boolean;
  isSculptural?: boolean;
  isPremiumGift?: boolean;
  editionLabel?: string;
}

export const IMAGES = {
  ceramicHero: '/src/assets/images/hero_ceramic_candle_1796818189846.jpg',
  flutedPillar: '/src/assets/images/hero_fluted_pillar_1796818193850.jpg',
  luxuryGiftBox: '/src/assets/images/hero_luxury_giftbox_1796818193913.jpg',
  miniBubble: '/src/assets/images/product_mini_bubble_1796818214574.jpg',
  ladooLuxe: '/src/assets/images/product_ladoo_luxe_1796818198236.jpg',
  studioPouring: '/src/assets/images/studio_hand_pouring_1796818323798.jpg',
} as const;

export interface HeroSlide {
  id: string;
  indexLabel: string;
  eyebrow: string;
  headline: string;
  subheadline: string;
  image: string;
  imagePosition: string;
  featuredProductId: string;
  featuredLabel: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    indexLabel: '01 / 03',
    eyebrow: 'EXAMPLE ATELIER · HANDCRAFTED',
    headline: 'Sculpted Light & Fine Home Fragrance',
    subheadline:
      'Small-batch scented candles hand-poured in clean-burning soy wax and botanical blends. Crafted for serene interiors and quiet daily rituals.',
    image: IMAGES.ceramicHero,
    imagePosition: 'center center',
    featuredProductId: 'winter-wonderland-candle',
    featuredLabel: 'Featured: Winter Wonderland Candle · $48',
  },
  {
    id: 'slide-2',
    indexLabel: '02 / 03',
    eyebrow: 'SCULPTURAL COLLECTION · RIBBONED PILLARS',
    headline: 'Architectural Form in Warm Soy & Satin',
    subheadline:
      'Hand-cast fluted pillars finished with raw ivory satin ribbon. Designed as quiet sculptural accents that illuminate long, unhurried evenings.',
    image: IMAGES.flutedPillar,
    imagePosition: 'center 35%',
    featuredProductId: 'sculpted-fluted-pillar',
    featuredLabel: 'Featured: Sculpted Fluted Pillar Candle · $54',
  },
  {
    id: 'slide-3',
    indexLabel: '03 / 03',
    eyebrow: 'THE ART OF GIFTING · KEEPSAKE BOXES',
    headline: 'Curated Boxes for Every Celebration',
    subheadline:
      'Linen-bound keepsake boxes nestled with botanical soy creations and finished with antique gold ribbon for weddings, housewarmings, and milestones.',
    image: IMAGES.luxuryGiftBox,
    imagePosition: 'center center',
    featuredProductId: 'snowflake-floral-set',
    featuredLabel: 'Featured: Snowflake Floral Candle Set · $42',
  },
];

export const PRODUCTS: Product[] = [
  // 1–4: Featured Creations
  {
    id: 'mini-bubble-set-4',
    slug: 'mini-bubble-candle-set-of-4',
    name: 'Mini Bubble Candle Set of 4',
    subtitle: 'Set of 4 Sculpted Cubes',
    collection: 'Festive Collection',
    scentFamily: 'Gourmand',
    price: 38,
    weight: '4 × 65g',
    burnTime: '14–16 hrs each',
    waxType: '100% Pure Soy & Botanical Wax Blend',
    wickType: 'Unbleached Braided Cotton Wick',
    notes: {
      top: 'Toasted Oat, Bergamot Peel',
      heart: 'Spiced Vanilla Bean, White Almond',
      base: 'Warm Tonka, Sandalwood Milk',
    },
    description:
      'Four hand-cast sculptural bubble cubes poured in muted alabaster, oat, terracotta ochre, and champagne ivory. Presented ready for effortless display on stone trays or holiday tables.',
    careTip: 'Always place sculptural bubble candles on a heat-safe travertine or ceramic dish before lighting.',
    image: IMAGES.miniBubble,
    imagePosition: 'center 58%',
    isFeatured: true,
    isGiftSet: true,
    isFestive: true,
    isSculptural: true,
    editionLabel: 'Atelier Bestseller',
  },
  {
    id: 'ladoo-luxe-set',
    slug: 'ladoo-luxe-candle-set',
    name: 'Ladoo Luxe Candle Set',
    subtitle: 'Festive Gift Collection',
    collection: 'Festive Collection',
    scentFamily: 'Gourmand',
    price: 34,
    weight: '2 × 110g',
    burnTime: '22–26 hrs each',
    waxType: 'Botanical Soy & Beeswax-Free Plant Blend',
    wickType: 'Unbleached Cotton Core Wick',
    notes: {
      top: 'Crushed Green Cardamom, Bitter Orange',
      heart: 'Saffron Thread, Roasted Pistachio, Marigold',
      base: 'Golden Amber, Warm Cedarwood',
    },
    description:
      'Inspired by heirloom Indian celebration rituals reimagined through a quiet-luxury lens. Hand-sculpted spherical wax motifs infused with cardamom, saffron, and warm amber.',
    careTip: 'Trim wick to 5mm prior to each burn and allow the surface pool to reach the carved rim on the first lighting.',
    image: IMAGES.ladooLuxe,
    imagePosition: 'center 55%',
    isFeatured: true,
    isGiftSet: true,
    isFestive: true,
    editionLabel: 'Festive Edition',
  },
  {
    id: 'sculpted-fluted-pillar',
    slug: 'sculpted-fluted-pillar-candle',
    name: 'Sculpted Fluted Pillar Candle',
    subtitle: 'Architectural Ribboned Pillar',
    collection: 'Sculptural Collection',
    scentFamily: 'Woody & Amber',
    price: 54,
    weight: '340g',
    burnTime: '52–58 hrs',
    waxType: 'High-Density Botanical Soy Pillar Wax',
    wickType: 'Flat-Braided Natural Cotton Wick',
    notes: {
      top: 'Black Fig, Pink Peppercorn',
      heart: 'Smoked Atlas Cedar, Dried Rose Petal',
      base: 'Labdanum Resin, Dark Guaiac Wood',
    },
    description:
      'Cast in fine fluted architectural moulds and hand-finished with an unbleached ivory satin ribbon. Offered in deep oxblood burgundy and alabaster cream tones.',
    careTip: 'Remove the satin ribbon before lighting and extinguish after 3-hour sessions to preserve the fluted silhouette.',
    image: IMAGES.flutedPillar,
    imagePosition: 'center 42%',
    isFeatured: true,
    isSculptural: true,
    editionLabel: 'Signature Pillar',
  },
  {
    id: 'winter-wonderland-candle',
    slug: 'winter-wonderland-candle',
    name: 'Winter Wonderland Candle',
    subtitle: 'Stoneware Wooden-Wick Vessel',
    collection: 'Festive Collection',
    scentFamily: 'Woody & Amber',
    price: 48,
    weight: '260g',
    burnTime: '48–54 hrs',
    waxType: 'Small-Batch Pure Soy & Coconut Wax',
    wickType: 'FSC-Certified Crackling Wooden Wick',
    notes: {
      top: 'Crisp Silver Fir, Frosted Eucalyptus',
      heart: 'White Birch Bark, Clove Bud',
      base: 'Fireside Santal, Soft Cashmere Amber',
    },
    description:
      'Hand-poured into a matte alabaster stoneware vessel with a gently crackling wooden wick. Evokes quiet winter mornings, crisp pine air, and hearth-warmed plaster rooms.',
    careTip: 'Pinch away charred wood tips gently before relighting to ensure a steady, soft hearth crackle.',
    image: IMAGES.ceramicHero,
    imagePosition: '58% center',
    isFeatured: true,
    isFestive: true,
    editionLabel: 'Limited Seasonal',
  },

  // 5: Featured Premium Gift Collection
  {
    id: 'snowflake-floral-set',
    slug: 'snowflake-floral-candle-set',
    name: 'Snowflake Floral Candle Set',
    subtitle: 'Set of 3 Gift Box',
    collection: 'Premium Gift Collection',
    scentFamily: 'Floral & Citrus',
    price: 42,
    weight: '3 × 95g',
    burnTime: '18–22 hrs each',
    waxType: 'Pure Botanical Soy Wax',
    wickType: 'Unbleached Cotton Wick',
    notes: {
      top: 'White Bergamot, Neroli Blossom',
      heart: 'Winter Jasmine, Pressed Iris Petal',
      base: 'White Musk, Pale Cedar',
    },
    description:
      'Our signature rigid linen keepsake box housing three finely embossed floral and snowflake soy candles wrapped in archival tissue and finished with antique gold satin ribbon.',
    careTip: 'Keep stored inside its linen box away from direct noon sun to preserve the intricate botanical relief.',
    image: IMAGES.luxuryGiftBox,
    imagePosition: 'center center',
    isGiftSet: true,
    isPremiumGift: true,
    isSculptural: true,
    editionLabel: 'Keepsake Box',
  },

  // 6: 4th Festive Edition (Completing exact 4 Festive Editions)
  {
    id: 'winter-village-trio',
    slug: 'winter-village-candle-trio',
    name: 'Winter Village Candle Trio',
    subtitle: 'Festive Keepsake Edition',
    collection: 'Festive Collection',
    scentFamily: 'Woody & Amber',
    price: 62,
    weight: '3 × 140g',
    burnTime: '30 hrs each',
    waxType: 'Pure Soy & Botanical Wax Blend',
    wickType: 'Unbleached Cotton Wick',
    notes: {
      top: 'Mandarin Zest, Star Anise',
      heart: 'Cinnamon Leaf, Cypress Needle',
      base: 'Smoked Benzoin, Aged Oak',
    },
    description:
      'A ceremonial festive trio combining warm spiced citrus and resinous evergreens, hand-poured in matte travertine-toned vessels for winter entertaining.',
    careTip: 'Burn together across a dining console or individually in adjacent rooms for a layered scent trail.',
    image: IMAGES.studioPouring,
    imagePosition: '38% 65%',
    isGiftSet: true,
    isFestive: true,
  },

  // 7–20: Completing the 20-piece Atelier Catalogue (ensuring exactly 10 Gift Sets total)
  {
    id: 'santal-ambre-no-14',
    slug: 'santal-ambre-no-14',
    name: 'Santal & Ambre No. 14',
    subtitle: 'Matte Ceramic Wooden-Wick Candle',
    collection: 'Signature Vessels',
    scentFamily: 'Woody & Amber',
    price: 52,
    weight: '280g',
    burnTime: '55–60 hrs',
    waxType: '100% Clean-Burning Soy & Rapeseed Wax',
    wickType: 'Crackling Cherrywood Wick',
    notes: {
      top: 'Australian Cardamom, Violet Leaf',
      heart: 'Mysore Sandalwood, Papyrus',
      base: 'Warm Golden Amber, Raw Leather',
    },
    description:
      'Our architectural house signature. Creamy sandalwood and dry papyrus settle into sunlit amber inside a tactile hand-thrown alabaster stoneware vessel.',
    careTip: 'Allow a full 2-hour melt pool on the initial burn; repurpose the stoneware vessel once finished.',
    image: IMAGES.ceramicHero,
    imagePosition: '62% 55%',
  },
  {
    id: 'fleur-dolivier-vessel',
    slug: 'fleur-dolivier-botanical-candle',
    name: "Fleur d'Olivier Vessel",
    subtitle: 'Botanical Apothecary Edition',
    collection: 'Botanical',
    scentFamily: 'Botanical',
    price: 46,
    weight: '240g',
    burnTime: '48 hrs',
    waxType: 'Pure Soy & Olive Wax Blend',
    wickType: 'Unbleached Cotton Wick',
    notes: {
      top: 'Crushed Olive Leaf, Green Lemon',
      heart: 'Wild Rosemary, White Fig Sap',
      base: 'Sun-Warmed Limestone, Vetiver Root',
    },
    description:
      'Sun-drenched Mediterranean olive groves bottled in calm botanical wax. Crisp, herbaceous, and luminous for bright morning living spaces.',
    careTip: 'Ideal for open kitchens and sunlit studies; trim wick to 5mm before each lighting.',
    image: IMAGES.ceramicHero,
    imagePosition: '30% 45%',
  },
  {
    id: 'oxblood-ivory-pillar-duo',
    slug: 'oxblood-ivory-fluted-duo',
    name: 'Oxblood & Ivory Pillar Duo',
    subtitle: 'Ribboned Sculptural Gift Set',
    collection: 'Sculptural Collection',
    scentFamily: 'Woody & Amber',
    price: 96,
    weight: '2 × 340g',
    burnTime: '55 hrs each',
    waxType: 'Botanical Soy Pillar Blend',
    wickType: 'Flat-Braided Cotton Wick',
    notes: {
      top: 'Pomegranate Rind, Clove Stem',
      heart: 'Damask Rose, Smoked Incense',
      base: 'Cedarwood, Patchouli Leaf',
    },
    description:
      'Our paired burgundy and cream fluted pillars presented in a linen keepsake sleeve with hand-tied ivory satin ribbons.',
    careTip: 'Display unlit as a sculptural pair or burn side by side on a travertine slab.',
    image: IMAGES.flutedPillar,
    imagePosition: 'center 52%',
    isGiftSet: true,
    isSculptural: true,
  },
  {
    id: 'cardamom-harvest-bowl',
    slug: 'cardamom-harvest-brass-candle',
    name: 'Cardamom Harvest Brass Bowl',
    subtitle: 'Hammered Brass Keepsake Vessel',
    collection: 'Botanical',
    scentFamily: 'Gourmand',
    price: 58,
    weight: '290g',
    burnTime: '50 hrs',
    waxType: 'Small-Batch Botanical Soy Wax',
    wickType: 'Double Unbleached Cotton Wick',
    notes: {
      top: 'Whole Green Cardamom, Star Anise',
      heart: 'Ceylon Cinnamon, Dried Bay Leaf',
      base: 'Honeyed Amber, Roasted Tonka',
    },
    description:
      'Hand-poured into an artisan-hammered antique brass katori bowl. Delivers an enveloping spiced botanical glow inspired by heritage spice markets.',
    careTip: 'Place on a coaster while lit, as hand-hammered brass conducts gentle ambient warmth.',
    image: IMAGES.ladooLuxe,
    imagePosition: '30% 62%',
  },
  {
    id: 'chamomile-stoneware-orb',
    slug: 'chamomile-stoneware-orb-candle',
    name: 'Chamomile Stoneware Orb',
    subtitle: 'Embossed Floral Sphere in Ceramic Bowl',
    collection: 'Sculptural Collection',
    scentFamily: 'Floral & Citrus',
    price: 44,
    weight: '210g',
    burnTime: '36 hrs',
    waxType: 'Pure Soy & Botanical Wax',
    wickType: 'Unbleached Cotton Wick',
    notes: {
      top: 'Roman Chamomile, Sweet Neroli',
      heart: 'Wild Meadow Daisy, White Tea',
      base: 'Soft Linen Musk, Pale Sandalwood',
    },
    description:
      'An intricately relief-moulded botanical sphere nestled within a speckled ceramic bowl, releasing soothing evening notes of chamomile and white tea.',
    careTip: 'Keep the stoneware dish beneath the orb throughout its burn cycle to catch melted wax cleanly.',
    image: IMAGES.ladooLuxe,
    imagePosition: '75% 58%',
    isSculptural: true,
  },
  {
    id: 'travertine-discovery-set',
    slug: 'travertine-atelier-discovery-set',
    name: 'Atelier Discovery Coffret',
    subtitle: 'Set of 4 Mini Ceramic Vessels',
    collection: 'Gift Sets',
    scentFamily: 'Botanical',
    price: 68,
    weight: '4 × 85g',
    burnTime: '18 hrs each',
    waxType: '100% Clean-Burning Soy Wax',
    wickType: 'Unbleached Cotton Wick',
    notes: {
      top: 'Lavender Spike, Bergamot, Cedar Leaf',
      heart: 'Santal, Night-Blooming Jasmine',
      base: 'Vetiver, Amber Resin, Soft Musk',
    },
    description:
      'Four miniature matte ceramic vessels poured directly from our apothecary bench—allowing you to experience our four core fragrance families across every room.',
    careTip: 'An ideal housewarming or travel ritual set; burn each votive for 1.5–2 hours per lighting.',
    image: IMAGES.studioPouring,
    imagePosition: '42% 72%',
    isGiftSet: true,
  },
  {
    id: 'housewarming-linen-hamper',
    slug: 'housewarming-linen-hamper',
    name: 'Housewarming Linen Hamper',
    subtitle: 'Ribboned Celebration Keepsake Box',
    collection: 'Gift Sets',
    scentFamily: 'Floral & Citrus',
    price: 84,
    weight: '420g Total',
    burnTime: '64 hrs combined',
    waxType: 'Pure Botanical Soy Blend',
    wickType: 'Cotton & Wooden Wicks',
    notes: {
      top: 'Amalfi Lemon, Crushed Eucalyptus',
      heart: 'White Freesia, Cotton Blossom',
      base: 'Blonde Cedar, Clean Vetiver',
    },
    description:
      'Our generously proportioned linen box curated for new homes. Features two sculpted votives, one embossed floral centerpiece, and an antique brass wick trimmer card.',
    careTip: 'Includes a blank heavy cotton correspondence card for your handwritten dedication.',
    image: IMAGES.luxuryGiftBox,
    imagePosition: '58% 55%',
    isGiftSet: true,
  },
  {
    id: 'ochre-bubble-solo',
    slug: 'terracotta-ochre-bubble-candle',
    name: 'Terracotta Ochre Bubble',
    subtitle: 'Single Sculptural Wax Cube',
    collection: 'Sculptural Collection',
    scentFamily: 'Gourmand',
    price: 26,
    weight: '150g',
    burnTime: '24 hrs',
    waxType: 'Natural Mineral-Tinted Soy Wax',
    wickType: 'Unbleached Cotton Wick',
    notes: {
      top: 'Spiced Fig, Blood Orange',
      heart: 'Cinnamon Bark, Caramelized Honey',
      base: 'Warm Amber, Smoked Vanilla',
    },
    description:
      'Tinted with subtle earthy ochre mineral pigments and hand-poured in our signature 27-sphere sculptural cube silhouette.',
    careTip: 'Best styled on travertine coasters or brass trays as a tactile bookshelf object.',
    image: IMAGES.miniBubble,
    imagePosition: '56% 42%',
    isSculptural: true,
  },
  {
    id: 'lavender-cedar-apothecary',
    slug: 'lavender-cedar-apothecary-vessel',
    name: 'Lavender & Cedar Vessel',
    subtitle: 'Evening Rest Ceramic Candle',
    collection: 'Botanical',
    scentFamily: 'Botanical',
    price: 45,
    weight: '240g',
    burnTime: '48–52 hrs',
    waxType: '100% Pure Soy & Botanical Wax',
    wickType: 'Unbleached Cotton Wick',
    notes: {
      top: 'High-Altitude French Lavender, Sage',
      heart: 'Virginia Cedarwood, Geranium Leaf',
      base: 'Earth Moss, Warm Frankincense',
    },
    description:
      'Formulated at our studio bench to quiet the transition from dusk to night. Herbal, grounded, and never sweet.',
    careTip: 'Light one hour before rest to fill the bedroom with calm botanical cedar and lavender.',
    image: IMAGES.studioPouring,
    imagePosition: '18% 55%',
  },
  {
    id: 'jasmine-neroli-ceramic',
    slug: 'jasmine-neroli-ceramic-candle',
    name: 'Jasmine & Neroli Vessel',
    subtitle: 'Courtyard Floral Edition',
    collection: 'Floral & Citrus',
    scentFamily: 'Floral & Citrus',
    price: 49,
    weight: '260g',
    burnTime: '52 hrs',
    waxType: 'Clean-Burning Soy & Botanical Wax',
    wickType: 'Crackling Wooden Wick',
    notes: {
      top: 'Bitter Orange Blossom, Petitgrain',
      heart: 'Indian Mogra Jasmine, Tuberose',
      base: 'Soft White Sandalwood, Musk',
    },
    description:
      'A nocturnal courtyard floral inspired by warm summer evenings. Luminous jasmine petals balanced by crisp green citrus leaves.',
    careTip: 'Extinguish with a snuffer rather than blowing to preserve the pure floral trail.',
    image: IMAGES.ceramicHero,
    imagePosition: '50% 48%',
  },
  {
    id: 'wedding-favour-suite',
    slug: 'wedding-favour-keepsake-suite',
    name: 'Bridal & Wedding Favour Suite',
    subtitle: 'Set of 6 Ribboned Mini Keepsakes',
    collection: 'Gift Sets',
    scentFamily: 'Floral & Citrus',
    price: 78,
    weight: '6 × 65g',
    burnTime: '14 hrs each',
    waxType: 'Pure Ivory Botanical Soy Wax',
    wickType: 'Unbleached Cotton Wick',
    notes: {
      top: 'Pear Blossom, White Bergamot',
      heart: 'Peony Petal, Rosewater',
      base: 'Cashmere Wood, White Amber',
    },
    description:
      'Six individually boxed miniature sculptural candles tied in ivory satin ribbon. Designed as refined celebration keepsakes and bespoke wedding table favours.',
    careTip: 'Custom monogram ribbon and scent pairing available for orders of 25+ suites via Studio Concierge.',
    image: IMAGES.luxuryGiftBox,
    imagePosition: '32% 45%',
    isGiftSet: true,
  },
  {
    id: 'smoked-oudh-amber-pillar',
    slug: 'smoked-oudh-fluted-pillar',
    name: 'Smoked Oudh & Velvet Pillar',
    subtitle: 'Deep Oxblood Fluted Edition',
    collection: 'Woody & Amber',
    scentFamily: 'Woody & Amber',
    price: 56,
    weight: '340g',
    burnTime: '56 hrs',
    waxType: 'Botanical Soy & Plant Pillar Wax',
    wickType: 'Braided Cotton Wick',
    notes: {
      top: 'Saffron, Dried Plum',
      heart: 'Aged Agarwood Oudh, Velvet Rose',
      base: 'Smoked Amber, Dark Sandalwood',
    },
    description:
      'A rich, atmospheric oxblood fluted pillar imbued with dry agarwood, saffron, and dark resinous amber for dramatic candlelit dinners.',
    careTip: 'Burn away from drafts to maintain an even central glow down the fluted column.',
    image: IMAGES.flutedPillar,
    imagePosition: '36% 52%',
  },
  {
    id: 'golden-hour-ritual-box',
    slug: 'golden-hour-ritual-gift-set',
    name: 'Golden Hour Ritual Box',
    subtitle: 'Ceramic Candle & Sculpted Bubble Pairing',
    collection: 'Gift Sets',
    scentFamily: 'Gourmand',
    price: 74,
    weight: '260g + 2 × 65g',
    burnTime: '75 hrs combined',
    waxType: '100% Pure Soy & Botanical Blend',
    wickType: 'Wooden & Cotton Wicks',
    notes: {
      top: 'Honeyed Bergamot, Warm Apricot',
      heart: 'Oat Milk, Cardamom Blossom',
      base: 'Toasted Vanilla, Pale Cedar',
    },
    description:
      'Pairs one signature stoneware wooden-wick vessel with two neutral mini bubble cubes in a ribboned alabaster presentation box.',
    careTip: 'Perfect for gifting to hosts and design lovers who appreciate tactile home rituals.',
    image: IMAGES.miniBubble,
    imagePosition: '46% 62%',
    isGiftSet: true,
  },
  {
    id: 'botanical-atelier-tasting-set',
    slug: 'botanical-atelier-tasting-set',
    name: 'Botanical Atelier Gift Duo',
    subtitle: 'Spiced Brass & Ceramic Pairing',
    collection: 'Gift Sets',
    scentFamily: 'Botanical',
    price: 88,
    weight: '2 × 220g',
    burnTime: '45 hrs each',
    waxType: 'Pure Botanical Soy Wax',
    wickType: 'Unbleached Cotton Wick',
    notes: {
      top: 'Green Cardamom, Crushed Bay Leaf',
      heart: 'Wild Chamomile, Clove Blossom',
      base: 'Warm Travertine Musk, Cedar',
    },
    description:
      'Brings together our hammered antique brass spiced candle and speckled stoneware botanical orb in one curated celebration gift set.',
    careTip: 'Both handmade vessels are food-safe after gentle warm soapy washing once the wax has finished.',
    image: IMAGES.ladooLuxe,
    imagePosition: 'center 52%',
    isGiftSet: true,
  },
];

export const CATEGORY_CARDS = [
  {
    id: 'cat-candles',
    filter: 'Candles' as CategoryFilter,
    count: '20 Pieces',
    title: 'Candles',
    description: 'All 20 handcrafted vessels & pillars',
    image: IMAGES.ceramicHero,
    imagePosition: '60% center',
  },
  {
    id: 'cat-bath-body',
    filter: 'Bath & Body' as CategoryFilter,
    count: 'Preview',
    title: 'Bath & Body',
    description: 'Botanical ritual editions in formulation',
    image: IMAGES.studioPouring,
    imagePosition: '22% 50%',
  },
  {
    id: 'cat-gift-sets',
    filter: 'Gift Sets' as CategoryFilter,
    count: '10 Sets',
    title: 'Gift Sets',
    description: 'Ribboned boxes & celebration keepsakes',
    image: IMAGES.luxuryGiftBox,
    imagePosition: 'center center',
  },
  {
    id: 'cat-festive',
    filter: 'Festive' as CategoryFilter,
    count: '4 Editions',
    title: 'Festive Collection',
    description: 'Mini Bubble, Ladoo Luxe & Winter Village',
    image: IMAGES.ladooLuxe,
    imagePosition: 'center 55%',
  },
];

export const CRAFTSMANSHIP_PILLARS = [
  {
    number: '01',
    title: 'Small-Batch Hand-Pouring',
    description:
      'Every vessel and sculptural pillar is poured by hand and inspected for a clean wax finish.',
  },
  {
    number: '02',
    title: 'Clean-Burning Wax Blends',
    description:
      'Pure soy and botanical wax formulations paired with unbleached cotton and crackling wooden wicks.',
  },
  {
    number: '03',
    title: 'Layered Botanical Scent',
    description:
      'Balanced top, heart, and base notes engineered for serene cold and hot throw without harsh smoke.',
  },
];

export const SOCIAL_GALLERY = [
  {
    id: 'ig-1',
    image: IMAGES.ceramicHero,
    imagePosition: '58% center',
    caption: 'Afternoon shadows & Santal & Ambre No. 14 on travertine.',
    productId: 'santal-ambre-no-14',
  },
  {
    id: 'ig-2',
    image: IMAGES.flutedPillar,
    imagePosition: 'center 48%',
    caption: 'Oxblood & Ivory fluted pillars finished in raw satin ribbon.',
    productId: 'sculpted-fluted-pillar',
  },
  {
    id: 'ig-3',
    image: IMAGES.luxuryGiftBox,
    imagePosition: 'center center',
    caption: 'Linen keepsake boxes prepared for winter gifting.',
    productId: 'snowflake-floral-set',
  },
  {
    id: 'ig-4',
    image: IMAGES.miniBubble,
    imagePosition: 'center 58%',
    caption: 'Mini Bubble Quartet resting on carved limestone.',
    productId: 'mini-bubble-set-4',
  },
  {
    id: 'ig-5',
    image: IMAGES.ladooLuxe,
    imagePosition: 'center 55%',
    caption: 'Cardamom, saffron & hand-hammered brass in morning light.',
    productId: 'ladoo-luxe-set',
  },
];

export const FREE_SHIPPING_THRESHOLD = 75;
