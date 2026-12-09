import { useEffect, useState } from 'react';
import { CategoryFilter, Product, ScentFamily } from './data/catalog';
import { BagDrawer } from './components/BagDrawer';
import { EditorialViews } from './components/EditorialViews';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSlider } from './components/HeroSlider';
import { HomeSections } from './components/HomeSections';
import { ProductModal } from './components/ProductModal';
import { SearchModal } from './components/SearchModal';
import { ShopCatalogue } from './components/ShopCatalogue';
import { StudioConcierge } from './components/StudioConcierge';
import {
  CartItem,
  OrderRecord,
  PageView,
  PolicyType,
  ShopNavigationTarget,
} from './types/store';

const BAG_STORAGE_KEY = 'example_atelier_bag_v1';
const ORDERS_STORAGE_KEY = 'example_atelier_orders_v1';

function loadInitialBag(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(BAG_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadInitialOrders(): OrderRecord[] {
  try {
    const raw = window.localStorage.getItem(ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>('home');
  const [policyType, setPolicyType] = useState<PolicyType>('shipping');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [selectedScent, setSelectedScent] = useState<ScentFamily | 'All'>('All');

  const [cart, setCart] = useState<CartItem[]>(loadInitialBag);
  const [orders, setOrders] = useState<OrderRecord[]>(loadInitialOrders);

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (view: PageView) => {
    setActiveView(view);
    scrollToTop();
  };

  const handleOpenShop = (target?: ShopNavigationTarget) => {
    setSelectedCategory(target?.category ?? 'All');
    setSelectedScent(target?.scent ?? 'All');
    setActiveView('shop');
    scrollToTop();
  };

  const handleOpenPolicy = (policy: PolicyType) => {
    setPolicyType(policy);
    setActiveView('policy');
    scrollToTop();
  };

  const handleAddToBag = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    setBagOpen(true);
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearBag = () => {
    setCart([]);
  };

  const handleOrderCreated = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
  };

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1E1B18]">
      <Header
        activeView={activeView}
        bagCount={bagCount}
        onNavigate={handleNavigate}
        onOpenShop={handleOpenShop}
        onOpenBag={() => setBagOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'home' && (
          <>
            <HeroSlider
              onShopNow={() => handleOpenShop({ category: 'All', scent: 'All' })}
              onDiscoverStory={() => handleNavigate('our-story')}
              onSelectProduct={(product) => setQuickViewProduct(product)}
            />
            <HomeSections
              onOpenShop={handleOpenShop}
              onSelectProduct={(product) => setQuickViewProduct(product)}
              onAddToBag={(product) => handleAddToBag(product, 1)}
              onNavigate={handleNavigate}
            />
          </>
        )}

        {activeView === 'shop' && (
          <ShopCatalogue
            selectedCategory={selectedCategory}
            selectedScent={selectedScent}
            onCategoryChange={setSelectedCategory}
            onScentChange={setSelectedScent}
            onSelectProduct={(product) => setQuickViewProduct(product)}
            onAddToBag={(product) => handleAddToBag(product, 1)}
            onBackHome={() => handleNavigate('home')}
          />
        )}

        {activeView !== 'home' && activeView !== 'shop' && (
          <EditorialViews
            view={activeView}
            policyType={policyType}
            orders={orders}
            onBackHome={() => handleNavigate('home')}
            onOpenShop={handleOpenShop}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <Footer
        onOpenShop={handleOpenShop}
        onNavigate={handleNavigate}
        onOpenPolicy={handleOpenPolicy}
        onOpenConcierge={() => setConciergeOpen(true)}
      />

      {/* Interactive Modals & Drawers */}
      <ProductModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToBag={handleAddToBag}
      />

      <BagDrawer
        isOpen={bagOpen}
        items={cart}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={handleClearBag}
        onOrderCreated={handleOrderCreated}
        onBrowseShop={() => handleOpenShop({ category: 'All', scent: 'All' })}
      />

      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product) => setQuickViewProduct(product)}
      />

      <StudioConcierge
        isOpen={conciergeOpen}
        onToggle={setConciergeOpen}
        onNavigate={handleNavigate}
        onOpenShop={handleOpenShop}
      />
    </div>
  );
}
