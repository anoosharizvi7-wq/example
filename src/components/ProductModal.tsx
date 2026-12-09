import { useEffect, useState } from 'react';
import { Flame, Minus, Plus, X } from 'lucide-react';
import { Product } from '../data/catalog';
import { EditorialImage } from './EditorialImage';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToBag: (product: Product, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAddToBag }: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1E1B18]/55 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Modal Panel */}
      <div className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#FAF7F2] border border-[#E5DDD3] shadow-2xl grid grid-cols-1 md:grid-cols-12">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-10 h-10 bg-[#FAF7F2]/90 border border-[#E5DDD3] flex items-center justify-center text-[#1E1B18] hover:bg-[#1E1B18] hover:text-[#FAF7F2] transition-colors cursor-pointer"
          aria-label="Close product details"
        >
          <X className="w-4 h-4 stroke-[1.5]" />
        </button>

        {/* Left Photography */}
        <div className="md:col-span-6 bg-[#F3EDE4] relative min-h-[320px] md:min-h-[540px] border-b md:border-b-0 md:border-r border-[#E5DDD3]">
          <EditorialImage
            src={product.image}
            alt={product.name}
            objectPosition={product.imagePosition}
            fallbackTitle={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Purchase & Fragrance Details Module */}
        <div className="md:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#9E7B56] mb-2">
              <span>{product.collection}</span>
              <span aria-hidden="true">·</span>
              <span>{product.scentFamily}</span>
            </div>

            <h2
              id="product-modal-title"
              className="font-serif text-[32px] sm:text-[36px] font-normal text-[#1E1B18] leading-[1.1] pr-8"
            >
              {product.name}
            </h2>

            <div className="mt-3 flex items-baseline gap-4 pb-5 border-b border-[#E5DDD3]">
              <span className="text-[22px] font-medium text-[#1E1B18] tabular-price">
                ${product.price}
              </span>
              <span className="text-[12.5px] text-[#6E665F]">
                {product.weight} &nbsp;·&nbsp; {product.burnTime}
              </span>
            </div>

            <p className="mt-5 text-[14.5px] text-[#6E665F] leading-[1.75]">
              {product.description}
            </p>

            {/* Fragrance Notes Pyramid */}
            <div className="mt-6 pt-5 border-t border-[#E5DDD3]">
              <p className="eyebrow text-[#1E1B18] mb-3.5">Fragrance Architecture</p>
              <dl className="space-y-2.5 text-[13.5px]">
                <div className="grid grid-cols-[76px_1fr] gap-3">
                  <dt className="text-[11px] tracking-[0.14em] uppercase text-[#9E7B56] pt-0.5">
                    Top
                  </dt>
                  <dd className="text-[#1E1B18]">{product.notes.top}</dd>
                </div>
                <div className="grid grid-cols-[76px_1fr] gap-3">
                  <dt className="text-[11px] tracking-[0.14em] uppercase text-[#9E7B56] pt-0.5">
                    Heart
                  </dt>
                  <dd className="text-[#1E1B18]">{product.notes.heart}</dd>
                </div>
                <div className="grid grid-cols-[76px_1fr] gap-3">
                  <dt className="text-[11px] tracking-[0.14em] uppercase text-[#9E7B56] pt-0.5">
                    Base
                  </dt>
                  <dd className="text-[#1E1B18]">{product.notes.base}</dd>
                </div>
              </dl>
            </div>

            {/* Wax, Wick & Care Details */}
            <div className="mt-6 pt-5 border-t border-[#E5DDD3] grid grid-cols-2 gap-4 text-[12.5px]">
              <div>
                <p className="text-[10.5px] tracking-[0.14em] uppercase text-[#6E665F] mb-1">
                  Wax Blend
                </p>
                <p className="text-[#1E1B18]">{product.waxType}</p>
              </div>
              <div>
                <p className="text-[10.5px] tracking-[0.14em] uppercase text-[#6E665F] mb-1">
                  Wick Craft
                </p>
                <p className="text-[#1E1B18]">{product.wickType}</p>
              </div>
            </div>

            <div className="mt-5 p-3.5 bg-[#F3EDE4] border border-[#E5DDD3] flex items-start gap-2.5 text-[12.5px] text-[#6E665F]">
              <Flame className="w-4 h-4 text-[#9E7B56] shrink-0 mt-0.5 stroke-[1.5]" />
              <p>{product.careTip}</p>
            </div>
          </div>

          {/* Quantity & Add to Bag Controls */}
          <div className="mt-7 pt-5 border-t border-[#E5DDD3] flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="inline-flex items-center justify-between border border-[#E5DDD3] bg-[#FAF7F2] h-12 px-2 sm:w-32 shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-9 h-9 flex items-center justify-center text-[#1E1B18] hover:text-[#9E7B56] cursor-pointer"
                aria-label="Decrease quantity"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-[14px] font-medium tabular-price">{quantity}</span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                className="w-9 h-9 flex items-center justify-center text-[#1E1B18] hover:text-[#9E7B56] cursor-pointer"
                aria-label="Increase quantity"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                onAddToBag(product, quantity);
                onClose();
              }}
              className="flex-1 h-12 px-6 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer tabular-price whitespace-nowrap"
            >
              Add to Bag · ${product.price * quantity}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
