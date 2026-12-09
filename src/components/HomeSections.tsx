import { ArrowRight, Instagram, Plus } from 'lucide-react';
import {
  CATEGORY_CARDS,
  CRAFTSMANSHIP_PILLARS,
  IMAGES,
  Product,
  PRODUCTS,
  SOCIAL_GALLERY,
} from '../data/catalog';
import { PageView, ShopNavigationTarget } from '../types/store';
import { EditorialImage } from './EditorialImage';

interface HomeSectionsProps {
  onOpenShop: (target?: ShopNavigationTarget) => void;
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onNavigate: (view: PageView) => void;
}

const VALUE_PROPS = [
  {
    title: '100% Hand-Poured',
    description: 'Small-batch soy & botanical wax',
  },
  {
    title: 'Clean Fine Fragrance',
    description: 'Phthalate-free botanical oils',
  },
  {
    title: 'Complimentary Delivery',
    description: 'Free shipping on orders above $75',
  },
  {
    title: 'Gift-Ready Presentation',
    description: 'Curated ribboned boxes & custom notes',
  },
];

export function HomeSections({
  onOpenShop,
  onSelectProduct,
  onAddToBag,
  onNavigate,
}: HomeSectionsProps) {
  const featuredProducts = PRODUCTS.filter((p) => p.isFeatured);
  const snowflakeProduct = PRODUCTS.find((p) => p.id === 'snowflake-floral-set')!;
  const ladooProduct = PRODUCTS.find((p) => p.id === 'ladoo-luxe-set')!;

  return (
    <>
      {/* 4. 4-Column Brand Value Strip (Hairline Bordered) */}
      <section className="w-full border-b border-[#E5DDD3] bg-[#FAF7F2]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E5DDD3]">
          {VALUE_PROPS.map((item, idx) => (
            <div
              key={item.title}
              className={`px-6 sm:px-8 py-7 lg:py-8 ${
                idx >= 2 ? 'sm:border-t lg:border-t-0 border-[#E5DDD3]' : ''
              }`}
            >
              <p className="font-serif text-[20px] font-medium text-[#1E1B18] leading-snug">
                {item.title}
              </p>
              <p className="mt-1.5 text-[13px] text-[#6E665F] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Shop by Category ("CURATED UNIVERSES") */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 lg:py-28">
        <div className="max-w-2xl mb-12 lg:mb-14">
          <p className="eyebrow text-[#9E7B56] mb-3">CURATED UNIVERSES</p>
          <h2 className="font-serif text-[36px] sm:text-[44px] font-normal tracking-[-0.01em] text-[#1E1B18] leading-[1.1]">
            Shop by Category
          </h2>
          <p className="mt-3.5 text-[15px] text-[#6E665F] leading-relaxed">
            Explore signature candles, festive sets, keepsake gifting, and upcoming studio rituals
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {CATEGORY_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onOpenShop({ category: card.filter, scent: 'All' })}
              className="group text-left flex flex-col cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9E7B56]"
            >
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#F3EDE4] border border-[#E5DDD3]">
                <EditorialImage
                  src={card.image}
                  alt={card.title}
                  objectPosition={card.imagePosition}
                  fallbackTitle={card.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>

              <div className="pt-5 flex flex-col flex-1">
                <p className="eyebrow text-[#9E7B56] mb-1.5">{card.count}</p>
                <h3 className="font-serif text-[26px] font-normal text-[#1E1B18] group-hover:text-[#9E7B56] transition-colors leading-tight">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] text-[#6E665F] leading-relaxed flex-1">
                  {card.description}
                </p>
                <span className="mt-4 inline-flex items-center gap-2 text-[12px] tracking-[0.14em] uppercase text-[#1E1B18] group-hover:text-[#9E7B56] transition-colors">
                  Explore
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.5] transition-transform duration-200 group-hover:translate-x-1" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="h-[1px] bg-[#E5DDD3]" />
      </div>

      {/* 6. Featured Creations Product Grid ("ATELIER SELECTION") */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 lg:py-28">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <p className="eyebrow text-[#9E7B56] mb-3">ATELIER SELECTION</p>
            <h2 className="font-serif text-[36px] sm:text-[44px] font-normal tracking-[-0.01em] text-[#1E1B18] leading-[1.1]">
              Featured Creations
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenShop({ category: 'All', scent: 'All' })}
            className="inline-flex items-center gap-2 text-[12px] tracking-[0.14em] uppercase text-[#1E1B18] hover:text-[#9E7B56] transition-colors self-start md:self-auto pb-1 border-b border-[#1E1B18]/30 hover:border-[#9E7B56] cursor-pointer whitespace-nowrap shrink-0"
          >
            View All 20 Products
            <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {featuredProducts.map((product) => (
            <article key={product.id} className="group flex flex-col">
              <div className="relative w-full aspect-[4/5] overflow-hidden bg-[#F3EDE4] border border-[#E5DDD3]">
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="block w-full h-full cursor-pointer text-left"
                  aria-label={`View details for ${product.name}`}
                >
                  <EditorialImage
                    src={product.image}
                    alt={product.name}
                    objectPosition={product.imagePosition}
                    fallbackTitle={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </button>

                {/* Subtle Hover Quick-Add Bar */}
                <div className="absolute inset-x-3 bottom-3 opacity-100 lg:opacity-0 lg:translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200">
                  <button
                    type="button"
                    onClick={() => onAddToBag(product)}
                    className="w-full py-2.5 px-4 bg-[#FAF7F2]/95 hover:bg-[#1E1B18] text-[#1E1B18] hover:text-[#FAF7F2] border border-[#E5DDD3] hover:border-[#1E1B18] text-[11px] tracking-[0.16em] uppercase font-medium transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5 stroke-[1.5]" />
                    Quick Add · ${product.price}
                  </button>
                </div>
              </div>

              <div className="pt-4 flex flex-col flex-1">
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#6E665F]">
                  {product.collection}
                </p>
                <div className="mt-1.5 flex items-baseline justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="text-left font-serif text-[22px] font-normal text-[#1E1B18] hover:text-[#9E7B56] transition-colors leading-snug cursor-pointer"
                  >
                    {product.name}
                  </button>
                  <span className="text-[15px] font-medium text-[#1E1B18] tabular-price shrink-0">
                    ${product.price}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] text-[#6E665F]">{product.scentFamily}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <button
            type="button"
            onClick={() => onOpenShop({ category: 'All', scent: 'All' })}
            className="px-9 py-4 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors duration-200 text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer whitespace-nowrap"
          >
            Explore Complete Shop Catalogue (20)
          </button>
        </div>
      </section>

      {/* 7. Featured Collection Split Banner (#F3EDE4 Background) */}
      <section className="w-full bg-[#F3EDE4] border-y border-[#E5DDD3]">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Studio Keepsake Gift Box Photograph */}
          <div className="lg:col-span-7 relative min-h-[380px] sm:min-h-[480px] lg:min-h-[600px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#E5DDD3]">
            <EditorialImage
              src={IMAGES.luxuryGiftBox}
              alt="Open cream linen keepsake candle gift box with antique gold satin ribbon"
              fallbackTitle="Premium Gift Collection"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-5 px-6 sm:px-10 lg:px-14 py-14 lg:py-20 flex flex-col justify-center">
            <p className="eyebrow text-[#9E7B56] mb-4">
              FEATURED COLLECTION · CURATED KEEPSAKE BOXES
            </p>
            <h2 className="font-serif text-[36px] sm:text-[44px] font-normal text-[#1E1B18] leading-[1.1] tracking-[-0.01em] mb-5">
              Premium Gift Collection
            </h2>
            <p className="text-[15px] text-[#6E665F] leading-[1.75] mb-10">
              Thoughtfully assembled for intimate weddings, housewarmings, and milestone
              celebrations. Each rigid linen keepsake box cradles our hand-poured botanical
              candles in crisp archival tissue and is hand-tied with antique satin ribbon—ready
              to present with a personalised correspondence note.
            </p>

            {/* 2-Column Mini Metric Row */}
            <div className="grid grid-cols-2 border-y border-[#E5DDD3] py-5 mb-10 gap-6">
              <div>
                <p className="eyebrow text-[#6E665F] mb-1">CURATED PIECES</p>
                <p className="font-serif text-[26px] text-[#1E1B18] tabular-price">1 Edition</p>
              </div>
              <div className="border-l border-[#E5DDD3] pl-6">
                <p className="eyebrow text-[#6E665F] mb-1">STARTING FROM</p>
                <p className="font-serif text-[26px] text-[#1E1B18] tabular-price">$42</p>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onOpenShop({ category: 'Premium Gift', scent: 'All' })}
                className="px-8 py-4 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors duration-200 text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer"
              >
                Explore Premium Gift Collection
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Brand Story Split Section ("THE EXAMPLE EXPERIENCE") */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Narrative Left */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="eyebrow text-[#9E7B56] mb-4">THE EXAMPLE EXPERIENCE</p>
            <h2 className="font-serif text-[38px] sm:text-[48px] font-normal text-[#1E1B18] leading-[1.08] tracking-[-0.015em] mb-6">
              Little Details, Beautiful Moments.
            </h2>
            <p className="text-[15px] text-[#6E665F] leading-[1.8] mb-5">
              We approach home fragrance as quiet architecture—an invisible layer that softens
              stone, timber, and linen the moment a wick catches flame. Every Example candle is
              blended and hand-poured in small studio runs using clean-burning soy and botanical
              waxes, calibrated for an unhurried, serene glow.
            </p>
            <p className="text-[15px] text-[#6E665F] leading-[1.8] mb-9">
              From the gentle crackle of cherrywood wicks to the weight of unglazed stoneware and
              raw satin ribbon, we believe everyday rituals deserve enduring craft.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('our-story')}
                className="px-7 py-3.5 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer whitespace-nowrap"
              >
                Discover Our Story
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="px-7 py-3.5 border border-[#1E1B18] text-[#1E1B18] hover:bg-[#1E1B18] hover:text-[#FAF7F2] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer whitespace-nowrap"
              >
                About Example
              </button>
            </div>
          </div>

          {/* Studio Pouring Photography Right */}
          <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[460px] overflow-hidden bg-[#F3EDE4] border border-[#E5DDD3]">
            <EditorialImage
              src={IMAGES.studioPouring}
              alt="Artisan pouring warm liquid soy wax into matte alabaster ceramic vessels"
              fallbackTitle="Example Atelier Studio"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Hairline Divider */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14">
        <div className="h-[1px] bg-[#E5DDD3]" />
      </div>

      {/* 9. The Art of Gifting Showcase */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 lg:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12 lg:mb-14">
          <div className="max-w-2xl">
            <p className="eyebrow text-[#9E7B56] mb-3">THE ART OF GIFTING</p>
            <h2 className="font-serif text-[36px] sm:text-[44px] font-normal text-[#1E1B18] leading-[1.1] tracking-[-0.01em] mb-4">
              Keepsake Boxes for Every Celebration
            </h2>
            <p className="text-[15px] text-[#6E665F] leading-relaxed">
              From intimate celebration hampers and housewarming gifts to bespoke wedding favours
              finished with custom satin ribbon detailing and personal stationery notes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenShop({ category: 'Gift Sets', scent: 'All' })}
              className="px-7 py-3.5 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer whitespace-nowrap"
            >
              Shop Gifts
            </button>
            <button
              type="button"
              onClick={() => onNavigate('bulk-orders')}
              className="px-7 py-3.5 border border-[#1E1B18] text-[#1E1B18] hover:bg-[#1E1B18] hover:text-[#FAF7F2] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer whitespace-nowrap"
            >
              Bulk &amp; Wedding Orders
            </button>
          </div>
        </div>

        {/* 2-Column Wide Editorial Spotlight Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
          {[
            {
              product: snowflakeProduct,
              subtitle: 'Set of 3 Gift Box',
              image: IMAGES.luxuryGiftBox,
              position: 'center center',
            },
            {
              product: ladooProduct,
              subtitle: 'Festive Gift Collection',
              image: IMAGES.ladooLuxe,
              position: 'center 58%',
            },
          ].map(({ product, subtitle, image, position }) => (
            <article
              key={product.id}
              className="group bg-[#F3EDE4] border border-[#E5DDD3] flex flex-col"
            >
              <button
                type="button"
                onClick={() => onSelectProduct(product)}
                className="relative w-full aspect-[16/10] overflow-hidden cursor-pointer text-left"
              >
                <EditorialImage
                  src={image}
                  alt={product.name}
                  objectPosition={position}
                  fallbackTitle={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </button>
              <div className="p-7 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-[#9E7B56] mb-2">{subtitle}</p>
                  <h3 className="font-serif text-[28px] font-normal text-[#1E1B18] leading-tight">
                    {product.name}
                  </h3>
                  <p className="mt-1.5 text-[15px] text-[#1E1B18] tabular-price font-medium">
                    ${product.price}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="inline-flex items-center gap-2 text-[12px] tracking-[0.14em] uppercase text-[#1E1B18] hover:text-[#9E7B56] transition-colors pb-1 border-b border-[#1E1B18]/30 hover:border-[#9E7B56] self-start sm:self-end cursor-pointer whitespace-nowrap shrink-0"
                >
                  View Details
                  <ArrowRight className="w-3.5 h-3.5 stroke-[1.5]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 10. 3-Column Craftsmanship Pillars ("ATELIER CRAFTSMANSHIP") */}
      <section className="w-full bg-[#F3EDE4]/70 border-y border-[#E5DDD3]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 lg:py-28">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <p className="eyebrow text-[#9E7B56] mb-3">ATELIER CRAFTSMANSHIP</p>
              <h2 className="font-serif text-[36px] sm:text-[44px] font-normal text-[#1E1B18] leading-[1.1] tracking-[-0.01em]">
                Crafted Slowly, Poured by Hand
              </h2>
            </div>

            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => onNavigate('our-story')}
                className="text-[12px] tracking-[0.14em] uppercase text-[#1E1B18] hover:text-[#9E7B56] transition-colors pb-1 border-b border-[#1E1B18]/30 hover:border-[#9E7B56] cursor-pointer whitespace-nowrap"
              >
                Learn More
              </button>
              <button
                type="button"
                onClick={() => onNavigate('candle-care')}
                className="text-[12px] tracking-[0.14em] uppercase text-[#1E1B18] hover:text-[#9E7B56] transition-colors pb-1 border-b border-[#1E1B18]/30 hover:border-[#9E7B56] cursor-pointer whitespace-nowrap"
              >
                Candle Care Guide
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-[#E5DDD3] divide-y md:divide-y-0 md:divide-x divide-[#E5DDD3]">
            {CRAFTSMANSHIP_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.number}
                className={`pt-8 pb-4 md:py-10 ${
                  idx === 0 ? 'md:pr-10' : idx === 1 ? 'md:px-10' : 'md:pl-10'
                }`}
              >
                <p className="font-serif text-[36px] text-[#9E7B56] leading-none mb-5 tabular-price">
                  {pillar.number}
                </p>
                <h3 className="font-serif text-[26px] font-normal text-[#1E1B18] leading-snug mb-3">
                  {pillar.title}
                </h3>
                <p className="text-[14.5px] text-[#6E665F] leading-[1.75]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. Social Gallery ("ATELIER JOURNAL ON INSTAGRAM") */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-20 lg:py-28">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 lg:mb-12">
          <div>
            <p className="eyebrow text-[#9E7B56] mb-3">ATELIER JOURNAL ON INSTAGRAM</p>
            <h2 className="font-serif text-[34px] sm:text-[42px] font-normal text-[#1E1B18] leading-[1.1]">
              In the Studio · @example_candle
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onOpenShop({ category: 'All', scent: 'All' })}
            className="inline-flex items-center gap-2 text-[12px] tracking-[0.14em] uppercase text-[#1E1B18] hover:text-[#9E7B56] transition-colors pb-1 border-b border-[#1E1B18]/30 hover:border-[#9E7B56] self-start sm:self-auto cursor-pointer whitespace-nowrap"
          >
            <Instagram className="w-3.5 h-3.5 stroke-[1.5]" />
            Follow @example_candle
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
          {SOCIAL_GALLERY.map((post) => {
            const linkedProduct =
              PRODUCTS.find((p) => p.id === post.productId) || PRODUCTS[0];
            return (
              <button
                key={post.id}
                type="button"
                onClick={() => onSelectProduct(linkedProduct)}
                className="group relative aspect-square overflow-hidden bg-[#F3EDE4] border border-[#E5DDD3] text-left cursor-pointer"
                aria-label={`${post.caption} — View ${linkedProduct.name}`}
              >
                <EditorialImage
                  src={post.image}
                  alt={post.caption}
                  objectPosition={post.imagePosition}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
                <div className="absolute inset-0 bg-[#1E1B18]/0 group-hover:bg-[#1E1B18]/55 transition-colors duration-300 flex flex-col justify-between p-4 opacity-0 group-hover:opacity-100">
                  <div className="flex justify-end">
                    <Instagram className="w-4 h-4 text-[#FAF7F2] stroke-[1.5]" />
                  </div>
                  <div>
                    <p className="text-[12px] leading-snug text-[#FAF7F2] line-clamp-2">
                      {post.caption}
                    </p>
                    <p className="mt-1.5 text-[10px] tracking-[0.16em] uppercase text-[#E5DDD3]">
                      View Piece →
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
