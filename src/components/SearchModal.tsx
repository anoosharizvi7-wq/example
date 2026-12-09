import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { Product, PRODUCTS } from '../data/catalog';
import { EditorialImage } from './EditorialImage';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

const SUGGESTED_QUERIES = ['Santal', 'Cardamom', 'Festive', 'Gift Box', 'Fluted Pillar', 'Jasmine'];

export function SearchModal({ isOpen, onClose, onSelectProduct }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(trimmed) ||
        p.collection.toLowerCase().includes(trimmed) ||
        p.scentFamily.toLowerCase().includes(trimmed) ||
        p.notes.top.toLowerCase().includes(trimmed) ||
        p.notes.heart.toLowerCase().includes(trimmed) ||
        p.notes.base.toLowerCase().includes(trimmed) ||
        p.description.toLowerCase().includes(trimmed)
    );
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search Atelier Catalogue"
    >
      <div
        className="fixed inset-0 bg-[#1E1B18]/50 backdrop-blur-[2px]"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-3xl bg-[#FAF7F2] border border-[#E5DDD3] shadow-2xl overflow-hidden">
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-[#E5DDD3]">
          <Search className="w-5 h-5 text-[#9E7B56] stroke-[1.5] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by candle name, fragrance note, or collection..."
            className="flex-1 bg-transparent text-[16px] text-[#1E1B18] placeholder:text-[#6E665F]/75 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-[11px] tracking-[0.14em] uppercase text-[#6E665F] hover:text-[#1E1B18] cursor-pointer px-2"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 flex items-center justify-center text-[#1E1B18] hover:text-[#9E7B56] cursor-pointer"
            aria-label="Close search"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Suggested Notes */}
        <div className="px-6 py-3.5 bg-[#F3EDE4]/70 border-b border-[#E5DDD3] flex flex-wrap items-center gap-x-5 gap-y-2">
          <span className="eyebrow text-[#6E665F]">Suggested:</span>
          {SUGGESTED_QUERIES.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="text-[12.5px] text-[#1E1B18] hover:text-[#9E7B56] transition-colors cursor-pointer"
            >
              {term}
            </button>
          ))}
        </div>

        {/* Results Grid */}
        <div className="max-h-[60vh] overflow-y-auto p-6">
          <p className="eyebrow text-[#6E665F] mb-4">
            {query.trim()
              ? `${results.length} matching ${results.length === 1 ? 'creation' : 'creations'}`
              : 'Popular Atelier Creations'}
          </p>

          {results.length === 0 ? (
            <div className="py-10 text-center">
              <p className="font-serif text-2xl text-[#1E1B18]">
                No matches found for &ldquo;{query}&rdquo;
              </p>
              <p className="mt-1.5 text-sm text-[#6E665F]">
                Try searching for a fragrance note such as santal, jasmine, cardamom, or cedar.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {results.map((product) => (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(product);
                  }}
                  className="group flex items-center gap-4 p-3 border border-[#E5DDD3] hover:border-[#9E7B56] bg-[#FAF7F2] hover:bg-[#F3EDE4]/60 transition-colors text-left cursor-pointer"
                >
                  <div className="w-16 h-20 bg-[#F3EDE4] shrink-0 overflow-hidden border border-[#E5DDD3]">
                    <EditorialImage
                      src={product.image}
                      alt={product.name}
                      objectPosition={product.imagePosition}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10.5px] tracking-[0.14em] uppercase text-[#9E7B56]">
                      {product.collection}
                    </p>
                    <p className="font-serif text-[19px] text-[#1E1B18] group-hover:text-[#9E7B56] transition-colors truncate">
                      {product.name}
                    </p>
                    <p className="text-[12px] text-[#6E665F] truncate mt-0.5">
                      {product.notes.top}
                    </p>
                    <p className="text-[13px] font-medium text-[#1E1B18] tabular-price mt-1">
                      ${product.price}
                    </p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#6E665F] group-hover:text-[#1E1B18] shrink-0 stroke-[1.5]" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
