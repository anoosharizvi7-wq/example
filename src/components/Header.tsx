import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { CategoryFilter } from '../data/catalog';
import { PageView, ShopNavigationTarget } from '../types/store';

interface HeaderProps {
  activeView: PageView;
  bagCount: number;
  onNavigate: (view: PageView) => void;
  onOpenShop: (target?: ShopNavigationTarget) => void;
  onOpenBag: () => void;
  onOpenSearch: () => void;
}

const COLLECTION_ITEMS: { label: string; meta: string; filter: CategoryFilter }[] = [
  { label: 'Candles', meta: '20 Pieces', filter: 'Candles' },
  { label: 'Gift Sets', meta: '10 Sets', filter: 'Gift Sets' },
  { label: 'Festive Collection', meta: '4 Editions', filter: 'Festive' },
  { label: 'Sculptural Collection', meta: '5 Editions', filter: 'Sculptural' },
  { label: 'Bath & Body', meta: 'Preview', filter: 'Bath & Body' },
];

export function Header({
  activeView,
  bagCount,
  onNavigate,
  onOpenShop,
  onOpenBag,
  onOpenSearch,
}: HeaderProps) {
  const [collectionsOpen, setCollectionsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCollectionsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const navLinkClass = (isActive: boolean) =>
    `relative text-[12px] tracking-[0.08em] uppercase transition-colors whitespace-nowrap shrink-0 py-1 ${
      isActive
        ? 'text-[#1E1B18] font-medium after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1px] after:bg-[#1E1B18]'
        : 'text-[#6E665F] hover:text-[#1E1B18]'
    }`;

  return (
    <>
      {/* 1. Slim Top Announcement Bar (scrolls naturally so mobile sticky stays compact) */}
      <div className="w-full bg-[#1E1B18] text-[#FAF7F2] border-b border-[#FAF7F2]/10">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 h-9 flex items-center justify-center text-center">
          <p className="text-[10px] sm:text-[11px] tracking-[0.18em] uppercase font-normal text-[#FAF7F2]/95 truncate">
            COMPLIMENTARY SHIPPING ABOVE $75 &nbsp;·&nbsp; SMALL-BATCH HAND-POURED
          </p>
        </div>
      </div>

      {/* 2. Sticky Editorial Navigation Header */}
      <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E5DDD3]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-10 h-16 lg:h-[74px] grid grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Left Navigation */}
          <div className="flex items-center">
            {/* Mobile Hamburger */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 -ml-2 text-[#1E1B18] hover:text-[#9E7B56] transition-colors"
              aria-label="Open menu"
            >
              <Menu className="w-5 h-5 stroke-[1.5]" />
            </button>

            {/* Desktop Left Links */}
            <nav className="hidden xl:flex items-center gap-6" aria-label="Primary Navigation">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className={navLinkClass(activeView === 'home')}
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => onOpenShop({ category: 'All', scent: 'All' })}
                className={navLinkClass(activeView === 'shop')}
              >
                Shop
              </button>

              {/* Collections Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setCollectionsOpen((prev) => !prev)}
                  aria-expanded={collectionsOpen}
                  aria-haspopup="menu"
                  className="inline-flex items-center gap-1 text-[12px] tracking-[0.08em] uppercase text-[#6E665F] hover:text-[#1E1B18] transition-colors whitespace-nowrap shrink-0 py-1"
                >
                  Collections
                  <ChevronDown
                    className={`w-3.5 h-3.5 stroke-[1.5] transition-transform duration-200 ${
                      collectionsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {collectionsOpen && (
                  <div
                    role="menu"
                    className="absolute left-0 top-full mt-3 w-72 bg-[#FAF7F2] border border-[#E5DDD3] shadow-[0_18px_40px_-15px_rgba(30,27,24,0.12)] py-2 z-50"
                  >
                    {COLLECTION_ITEMS.map((item) => (
                      <button
                        key={item.filter}
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setCollectionsOpen(false);
                          onOpenShop({ category: item.filter, scent: 'All' });
                        }}
                        className="w-full px-5 py-3 flex items-center justify-between text-left hover:bg-[#F3EDE4] transition-colors group"
                      >
                        <span className="text-[13px] text-[#1E1B18] group-hover:text-[#9E7B56] transition-colors">
                          {item.label}
                        </span>
                        <span className="text-[11px] tracking-[0.1em] uppercase text-[#6E665F]">
                          {item.meta}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => onNavigate('our-story')}
                className={navLinkClass(activeView === 'our-story')}
              >
                Our Story
              </button>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className={navLinkClass(activeView === 'about')}
              >
                About Us
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className={navLinkClass(activeView === 'contact')}
              >
                Contact Us
              </button>
            </nav>
          </div>

          {/* Center Brand Wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex flex-col items-center justify-center group whitespace-nowrap shrink-0 px-2"
            aria-label="Example Atelier Home"
          >
            <span className="font-serif text-[22px] sm:text-[26px] tracking-[0.22em] font-medium leading-none text-[#1E1B18] group-hover:text-[#9E7B56] transition-colors">
              EXAMPLE
            </span>
            <span className="mt-1 text-[9px] tracking-[0.34em] uppercase text-[#6E665F] leading-none">
              ATELIER
            </span>
          </button>

          {/* Right Utility Actions */}
          <div className="flex items-center justify-end gap-3 sm:gap-6">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex items-center gap-1.5 text-[12px] tracking-[0.08em] uppercase text-[#6E665F] hover:text-[#1E1B18] transition-colors min-h-[40px] px-1 whitespace-nowrap shrink-0"
              aria-label="Search catalog"
            >
              <Search className="w-4 h-4 stroke-[1.5]" />
              <span className="hidden md:inline">Search</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('account')}
              className="inline-flex items-center gap-1.5 text-[12px] tracking-[0.08em] uppercase text-[#6E665F] hover:text-[#1E1B18] transition-colors min-h-[40px] px-1 whitespace-nowrap shrink-0"
              aria-label="Account and Orders"
            >
              <User className="w-4 h-4 stroke-[1.5]" />
              <span className="hidden md:inline">Account</span>
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              className="inline-flex items-center gap-2 text-[12px] tracking-[0.12em] uppercase text-[#1E1B18] hover:text-[#9E7B56] transition-colors font-medium min-h-[40px] pl-1 whitespace-nowrap shrink-0"
              aria-label={`Shopping bag with ${bagCount} items`}
            >
              <ShoppingBag className="w-4 h-4 stroke-[1.5]" />
              <span className="tabular-price">BAG ({bagCount})</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 xl:hidden">
          <div
            className="fixed inset-0 bg-[#1E1B18]/45 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-full max-w-xs bg-[#FAF7F2] border-r border-[#E5DDD3] flex flex-col justify-between p-6 overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-[#E5DDD3]">
                <div>
                  <p className="font-serif text-xl tracking-[0.22em] text-[#1E1B18]">EXAMPLE</p>
                  <p className="text-[9px] tracking-[0.3em] uppercase text-[#6E665F] mt-0.5">ATELIER</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-10 h-10 flex items-center justify-center text-[#1E1B18]"
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>

              <div className="py-6 flex flex-col gap-4 border-b border-[#E5DDD3]">
                {[
                  { label: 'Home', action: () => onNavigate('home') },
                  { label: 'Shop All (20)', action: () => onOpenShop({ category: 'All', scent: 'All' }) },
                  { label: 'Our Story', action: () => onNavigate('our-story') },
                  { label: 'About Us', action: () => onNavigate('about') },
                  { label: 'Candle Care Guide', action: () => onNavigate('candle-care') },
                  { label: 'Bulk & Wedding Orders', action: () => onNavigate('bulk-orders') },
                  { label: 'Contact Us', action: () => onNavigate('contact') },
                ].map((link) => (
                  <button
                    key={link.label}
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      link.action();
                    }}
                    className="text-left font-serif text-2xl text-[#1E1B18] hover:text-[#9E7B56] transition-colors"
                  >
                    {link.label}
                  </button>
                ))}
              </div>

              <div className="py-6">
                <p className="eyebrow text-[#6E665F] mb-4">Collections</p>
                <div className="flex flex-col gap-3">
                  {COLLECTION_ITEMS.map((item) => (
                    <button
                      key={item.filter}
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenShop({ category: item.filter, scent: 'All' });
                      }}
                      className="flex items-center justify-between text-left text-sm text-[#1E1B18] hover:text-[#9E7B56]"
                    >
                      <span>{item.label}</span>
                      <span className="text-xs text-[#6E665F]">{item.meta}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-[#E5DDD3] text-xs text-[#6E665F] space-y-1">
              <p>Little Details, Beautiful Moments.</p>
              <p>hello@examplecandles.com</p>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
