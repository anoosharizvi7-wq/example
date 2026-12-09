import { useMemo, useState } from 'react';
import { ArrowLeft, Check, Plus, SlidersHorizontal } from 'lucide-react';
import {
  CategoryFilter,
  IMAGES,
  Product,
  PRODUCTS,
  ScentFamily,
} from '../data/catalog';
import { EditorialImage } from './EditorialImage';

interface ShopCatalogueProps {
  selectedCategory: CategoryFilter;
  selectedScent: ScentFamily | 'All';
  onCategoryChange: (cat: CategoryFilter) => void;
  onScentChange: (scent: ScentFamily | 'All') => void;
  onSelectProduct: (product: Product) => void;
  onAddToBag: (product: Product) => void;
  onBackHome: () => void;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';

const CATEGORY_TABS: { label: string; value: CategoryFilter; count: string }[] = [
  { label: 'All Pieces', value: 'All', count: '20' },
  { label: 'Candles', value: 'Candles', count: '20' },
  { label: 'Gift Sets', value: 'Gift Sets', count: '10' },
  { label: 'Festive Collection', value: 'Festive', count: '4' },
  { label: 'Sculptural Collection', value: 'Sculptural', count: '5' },
  { label: 'Premium Gift', value: 'Premium Gift', count: '1' },
  { label: 'Bath & Body', value: 'Bath & Body', count: 'Preview' },
];

const SCENT_FILTERS: (ScentFamily | 'All')[] = [
  'All',
  'Woody & Amber',
  'Floral & Citrus',
  'Botanical',
  'Gourmand',
];

export function ShopCatalogue({
  selectedCategory,
  selectedScent,
  onCategoryChange,
  onScentChange,
  onSelectProduct,
  onAddToBag,
  onBackHome,
}: ShopCatalogueProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'Bath & Body') return [];

    const byCategory = PRODUCTS.filter((p) => {
      if (selectedCategory === 'All' || selectedCategory === 'Candles') return true;
      if (selectedCategory === 'Gift Sets') return Boolean(p.isGiftSet);
      if (selectedCategory === 'Festive') return Boolean(p.isFestive);
      if (selectedCategory === 'Sculptural') return Boolean(p.isSculptural);
      if (selectedCategory === 'Premium Gift') return Boolean(p.isPremiumGift);
      return true;
    });

    const byScent =
      selectedScent === 'All'
        ? byCategory
        : byCategory.filter((p) => p.scentFamily === selectedScent);

    const sorted = [...byScent];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'name-asc') sorted.sort((a, b) => a.name.localeCompare(b.name));
    else {
      sorted.sort((a, b) => Number(Boolean(b.isFeatured)) - Number(Boolean(a.isFeatured)));
    }
    return sorted;
  }, [selectedCategory, selectedScent, sortBy]);

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistEmail.trim()) return;
    setWaitlistSubmitted(true);
    setWaitlistEmail('');
  };

  const categoryTitle =
    selectedCategory === 'All'
      ? 'Complete Atelier Catalogue'
      : selectedCategory === 'Candles'
      ? 'Hand-Poured Candles'
      : selectedCategory === 'Gift Sets'
      ? 'Gift Sets & Keepsakes'
      : selectedCategory === 'Festive'
      ? 'Festive Collection'
      : selectedCategory === 'Sculptural'
      ? 'Sculptural Collection'
      : selectedCategory === 'Premium Gift'
      ? 'Premium Gift Collection'
      : 'Bath & Body · Atelier Preview';

  return (
    <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-12 lg:py-16">
      {/* Breadcrumb Back Action */}
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#6E665F] hover:text-[#1E1B18] transition-colors mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
        Return to Atelier
      </button>

      {/* Editorial Shop Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E5DDD3]">
        <div className="max-w-2xl">
          <p className="eyebrow text-[#9E7B56] mb-3">SMALL-BATCH COLLECTION</p>
          <h1 className="font-serif text-[40px] sm:text-[52px] font-normal text-[#1E1B18] leading-[1.06] tracking-[-0.015em]">
            {categoryTitle}
          </h1>
          <p className="mt-3.5 text-[15px] text-[#6E665F] leading-relaxed">
            Clean-burning soy and botanical wax creations hand-poured in small batches. Filter by
            collection or olfactory family to find your signature quiet-luxury scent.
          </p>
        </div>

        <div className="flex items-center gap-3 self-start lg:self-end shrink-0">
          <SlidersHorizontal className="w-4 h-4 text-[#6E665F] stroke-[1.5]" />
          <label htmlFor="catalog-sort" className="text-[11px] tracking-[0.14em] uppercase text-[#6E665F]">
            Sort
          </label>
          <select
            id="catalog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="bg-[#FAF7F2] border border-[#E5DDD3] px-3.5 py-2 text-[13px] text-[#1E1B18] focus:border-[#1E1B18] cursor-pointer"
          >
            <option value="featured">Atelier Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name-asc">Alphabetical: A–Z</option>
          </select>
        </div>
      </div>

      {/* Category & Scent Filter Controls */}
      <div className="py-7 border-b border-[#E5DDD3] space-y-5">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter by category">
          {CATEGORY_TABS.map((tab) => {
            const active = selectedCategory === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(tab.value)}
                className={`px-4 py-2 text-[12px] tracking-[0.08em] uppercase transition-colors cursor-pointer whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-[#1E1B18] text-[#FAF7F2] border-[#1E1B18]'
                    : 'bg-transparent text-[#6E665F] border-[#E5DDD3] hover:border-[#1E1B18] hover:text-[#1E1B18]'
                }`}
              >
                {tab.label}{' '}
                <span className={active ? 'text-[#E5DDD3] ml-1' : 'text-[#9E7B56] ml-1'}>
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Scent Family Row */}
        {selectedCategory !== 'Bath & Body' && (
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-1">
            <span className="eyebrow text-[#6E665F]">Scent Family:</span>
            <div className="flex flex-wrap items-center gap-4">
              {SCENT_FILTERS.map((scent) => {
                const active = selectedScent === scent;
                return (
                  <button
                    key={scent}
                    type="button"
                    onClick={() => onScentChange(scent)}
                    className={`text-[13px] pb-0.5 transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'text-[#1E1B18] font-medium border-b border-[#1E1B18]'
                        : 'text-[#6E665F] hover:text-[#1E1B18]'
                    }`}
                  >
                    {scent === 'All' ? 'All Scents' : scent}
                  </button>
                );
              })}
            </div>

            <span className="ml-auto text-[12px] text-[#6E665F] tabular-price">
              Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'creation' : 'creations'}
            </span>
          </div>
        )}
      </div>

      {/* Bath & Body Preview View */}
      {selectedCategory === 'Bath & Body' ? (
        <div className="my-12 bg-[#F3EDE4] border border-[#E5DDD3] grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 min-h-[340px] lg:min-h-[460px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#E5DDD3]">
            <EditorialImage
              src={IMAGES.studioPouring}
              alt="Botanical apothecary glass bottles in formulation at Example Atelier"
              objectPosition="20% 48%"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <p className="eyebrow text-[#9E7B56] mb-3">IN FORMULATION · AUTUMN RELEASE</p>
            <h2 className="font-serif text-[36px] sm:text-[42px] font-normal text-[#1E1B18] leading-[1.1] mb-4">
              Bath &amp; Body Rituals
            </h2>
            <p className="text-[15px] text-[#6E665F] leading-[1.8] mb-6">
              Our upcoming botanical body collection extends the quiet calm of Example Atelier
              beyond candlelight—featuring cold-pressed Santal &amp; Olive Leaf hand cleansers,
              botanical bath soaking salts, and dry body oils housed in apothecary amber glass.
            </p>
            <p className="text-[13px] text-[#6E665F] mb-6">
              Leave your email to receive a private preview invitation ahead of public release.
            </p>

            {waitlistSubmitted ? (
              <div className="inline-flex items-center gap-2.5 text-[14px] text-[#1E1B18] py-3 px-4 bg-[#FAF7F2] border border-[#E5DDD3]">
                <Check className="w-4 h-4 text-[#9E7B56]" />
                You are on the private Bath &amp; Body preview list.
              </div>
            ) : (
              <form onSubmit={handleWaitlistSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  value={waitlistEmail}
                  onChange={(e) => setWaitlistEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] text-[#1E1B18] placeholder:text-[#6E665F]/70 focus:border-[#1E1B18]"
                />
                <button
                  type="submit"
                  className="px-7 py-3 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer whitespace-nowrap"
                >
                  Notify Me
                </button>
              </form>
            )}
          </div>
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="py-20 text-center border border-[#E5DDD3] my-10 bg-[#F3EDE4]/40 px-6">
          <p className="font-serif text-2xl text-[#1E1B18] mb-2">
            No creations match this scent &amp; collection pairing.
          </p>
          <p className="text-sm text-[#6E665F] mb-6">
            Try clearing the scent family filter to browse all pieces in this collection.
          </p>
          <button
            type="button"
            onClick={() => {
              onCategoryChange('All');
              onScentChange('All');
            }}
            className="px-6 py-3 bg-[#1E1B18] text-[#FAF7F2] text-[12px] tracking-[0.15em] uppercase cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-12">
          {filteredProducts.map((product) => (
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
                <div className="flex items-center gap-2 text-[11px] tracking-[0.12em] uppercase text-[#6E665F]">
                  <span>{product.collection}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#9E7B56]">{product.scentFamily}</span>
                </div>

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

                <p className="mt-1 text-[12.5px] text-[#6E665F] line-clamp-1">
                  {product.notes.top} · {product.weight}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
