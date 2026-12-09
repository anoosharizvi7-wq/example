import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_SLIDES, Product, PRODUCTS } from '../data/catalog';
import { EditorialImage } from './EditorialImage';

interface HeroSliderProps {
  onShopNow: () => void;
  onDiscoverStory: () => void;
  onSelectProduct: (product: Product) => void;
}

export function HeroSlider({
  onShopNow,
  onDiscoverStory,
  onSelectProduct,
}: HeroSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6800);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[activeIndex];
  const featuredProduct =
    PRODUCTS.find((p) => p.id === currentSlide.featuredProductId) || PRODUCTS[3];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  return (
    <section
      className="relative w-full min-h-[78vh] lg:min-h-[85vh] flex items-end lg:items-center overflow-hidden bg-[#1E1B18]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured Atelier Campaigns"
    >
      {/* Full-Bleed Crossfading Photography */}
      {HERO_SLIDES.map((slide, idx) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-700 ease-out ${
            idx === activeIndex ? 'opacity-100 z-0' : 'opacity-0 z-0 pointer-events-none'
          }`}
          aria-hidden={idx !== activeIndex}
        >
          <EditorialImage
            src={slide.image}
            alt={slide.headline}
            objectPosition={slide.imagePosition}
            priority={idx === 0}
            className={`w-full h-full object-cover transition-transform duration-[6000ms] ease-out ${
              idx === activeIndex ? 'scale-[1.03]' : 'scale-100'
            }`}
          />
          {/* Measured Editorial Scrim for Crisp WCAG AA Contrast */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1E1B18]/80 via-[#1E1B18]/48 to-[#1E1B18]/18" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18]/65 via-transparent to-[#1E1B18]/15" />
        </div>
      ))}

      {/* Main Hero Copy Container */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 pt-20 pb-28 sm:pb-32 lg:py-24">
        <div className="max-w-2xl">
          <p className="eyebrow text-[#E5DDD3] mb-5">{currentSlide.eyebrow}</p>

          <h1 className="font-serif text-[42px] sm:text-[56px] lg:text-[68px] font-normal leading-[1.04] tracking-[-0.015em] text-[#FAF7F2] mb-6">
            {currentSlide.headline}
          </h1>

          <p className="text-[15px] sm:text-[16px] leading-[1.7] font-light text-[#FAF7F2]/88 max-w-xl mb-9">
            {currentSlide.subheadline}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onShopNow}
              className="px-8 py-3.5 bg-[#1E1B18] text-[#FAF7F2] border border-[#FAF7F2]/25 hover:bg-[#FAF7F2] hover:text-[#1E1B18] transition-colors duration-200 text-[12px] tracking-[0.16em] uppercase font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              Shop Now
            </button>
            <button
              type="button"
              onClick={onDiscoverStory}
              className="px-8 py-3.5 bg-transparent text-[#FAF7F2] border border-[#FAF7F2]/65 hover:border-[#FAF7F2] hover:bg-[#FAF7F2]/10 transition-colors duration-200 text-[12px] tracking-[0.16em] uppercase font-normal whitespace-nowrap shrink-0 cursor-pointer"
            >
              Discover Our Story
            </button>
          </div>
        </div>
      </div>

      {/* Bottom-Right Floating Editorial Feature Bar & Slide Controls */}
      <div className="absolute z-20 bottom-6 left-5 right-5 sm:left-8 sm:right-8 lg:left-14 lg:right-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        {/* Subtle Slide Progress Indicator Lines */}
        <div className="hidden sm:flex items-center gap-2.5 pb-1" role="tablist" aria-label="Slide selector">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`View slide ${idx + 1}: ${slide.headline}`}
              onClick={() => setActiveIndex(idx)}
              className="py-2 group cursor-pointer"
            >
              <span
                className={`block h-[2px] transition-all duration-300 ${
                  idx === activeIndex
                    ? 'w-12 bg-[#FAF7F2]'
                    : 'w-6 bg-[#FAF7F2]/35 group-hover:bg-[#FAF7F2]/70'
                }`}
              />
            </button>
          ))}
        </div>

        {/* Right Cluster: Featured Product + 01 / 03 Controls */}
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between sm:justify-end gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => onSelectProduct(featuredProduct)}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 bg-[#FAF7F2]/95 text-[#1E1B18] border border-[#E5DDD3] hover:bg-[#F3EDE4] transition-colors text-[12px] tracking-[0.03em] cursor-pointer group"
          >
            <span className="tabular-price font-normal">{currentSlide.featuredLabel}</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.5] text-[#9E7B56] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <div className="inline-flex items-center bg-[#1E1B18]/85 backdrop-blur-sm border border-[#FAF7F2]/20 text-[#FAF7F2]">
            <button
              type="button"
              onClick={handlePrev}
              className="w-10 h-10 flex items-center justify-center hover:bg-[#FAF7F2]/10 transition-colors cursor-pointer"
              aria-label="Previous slide"
            >
              <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
            </button>
            <span className="px-3 text-[11px] tracking-[0.18em] tabular-price border-x border-[#FAF7F2]/15">
              {currentSlide.indexLabel}
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="w-10 h-10 flex items-center justify-center hover:bg-[#FAF7F2]/10 transition-colors cursor-pointer"
              aria-label="Next slide"
            >
              <ArrowRight className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
