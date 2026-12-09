import { useEffect, useState } from 'react';
import { ArrowLeft, Check, Gift, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD } from '../data/catalog';
import { CartItem, OrderRecord } from '../types/store';
import { EditorialImage } from './EditorialImage';

interface BagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearBag: () => void;
  onOrderCreated: (order: OrderRecord) => void;
  onBrowseShop: () => void;
}

type DrawerStep = 'bag' | 'checkout' | 'confirmed';

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
  onOrderCreated,
  onBrowseShop,
}: BagDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('bag');
  const [giftNote, setGiftNote] = useState('');
  const [includeGiftNote, setIncludeGiftNote] = useState(false);

  // Checkout state
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('Credit / Debit Card');
  const [latestOrder, setLatestOrder] = useState<OrderRecord | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen && step === 'confirmed') {
      setStep('bag');
    }
  }, [isOpen, step]);

  if (!isOpen) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0;
  const shippingCost = subtotal === 0 ? 0 : qualifiesFreeShipping ? 0 : 9;
  const total = subtotal + shippingCost;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderNum = `EX-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: OrderRecord = {
      id: orderNum,
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      }),
      customerName: customerName.trim(),
      email: email.trim(),
      address: address.trim(),
      city: city.trim(),
      postalCode: postalCode.trim(),
      paymentMethod,
      giftNote: includeGiftNote ? giftNote.trim() : undefined,
      items: items.map((item) => ({
        productId: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.image,
      })),
      subtotal,
      shipping: shippingCost,
      total,
      status: 'Confirmed — Preparing in Atelier',
    };

    onOrderCreated(newOrder);
    setLatestOrder(newOrder);
    onClearBag();
    setGiftNote('');
    setIncludeGiftNote(false);
    setStep('confirmed');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-[#1E1B18]/45 backdrop-blur-[2px]"
        onClick={onClose}
      />

      {/* Slide-Over Panel */}
      <aside className="relative z-10 w-full max-w-md bg-[#FAF7F2] border-l border-[#E5DDD3] h-full flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-6 py-5 border-b border-[#E5DDD3] flex items-center justify-between">
          <div className="flex items-center gap-3">
            {step === 'checkout' && (
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="text-[#6E665F] hover:text-[#1E1B18] cursor-pointer"
                aria-label="Back to shopping bag"
              >
                <ArrowLeft className="w-4 h-4 stroke-[1.5]" />
              </button>
            )}
            <div>
              <h2 className="font-serif text-[26px] font-normal text-[#1E1B18] leading-none">
                {step === 'bag'
                  ? 'Shopping Bag'
                  : step === 'checkout'
                  ? 'Atelier Checkout'
                  : 'Order Confirmed'}
              </h2>
              {step === 'bag' && (
                <p className="text-[11px] tracking-[0.14em] uppercase text-[#6E665F] mt-1 tabular-price">
                  {items.reduce((acc, i) => acc + i.quantity, 0)} Pieces
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 flex items-center justify-center text-[#1E1B18] hover:text-[#9E7B56] transition-colors cursor-pointer"
            aria-label="Close shopping bag"
          >
            <X className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>

        {/* Free Shipping Progress Bar (Step = bag) */}
        {step === 'bag' && items.length > 0 && (
          <div className="px-6 py-3.5 bg-[#F3EDE4] border-b border-[#E5DDD3]">
            <p className="text-[12px] text-[#1E1B18] mb-2 tabular-price">
              {qualifiesFreeShipping ? (
                <span>Complimentary Atelier shipping unlocked on your order.</span>
              ) : (
                <span>
                  Add <strong className="font-medium">${remainingForFreeShipping}</strong> more for
                  complimentary shipping.
                </span>
              )}
            </p>
            <div className="w-full h-[3px] bg-[#E5DDD3] overflow-hidden">
              <div
                className="h-full bg-[#9E7B56] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'bag' && (
            <>
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-8 h-8 text-[#9E7B56] stroke-[1.25] mb-4" />
                  <h3 className="font-serif text-[26px] text-[#1E1B18] mb-2">
                    Your bag is currently empty
                  </h3>
                  <p className="text-[14px] text-[#6E665F] max-w-xs mb-7 leading-relaxed">
                    Discover our small-batch soy candles, fluted sculptural pillars, and linen
                    keepsake gift boxes.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseShop();
                    }}
                    className="px-7 py-3.5 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer"
                  >
                    Explore Catalogue (20)
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map(({ product, quantity }) => (
                    <div
                      key={product.id}
                      className="flex gap-4 pb-6 border-b border-[#E5DDD3]"
                    >
                      <div className="w-20 h-24 bg-[#F3EDE4] border border-[#E5DDD3] shrink-0 overflow-hidden">
                        <EditorialImage
                          src={product.image}
                          alt={product.name}
                          objectPosition={product.imagePosition}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-serif text-[19px] text-[#1E1B18] leading-snug">
                              {product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              className="text-[#6E665F] hover:text-[#1E1B18] p-1 cursor-pointer"
                              aria-label={`Remove ${product.name}`}
                            >
                              <Trash2 className="w-3.5 h-3.5 stroke-[1.5]" />
                            </button>
                          </div>
                          <p className="text-[11.5px] text-[#6E665F] mt-0.5">
                            {product.collection} · {product.weight}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#E5DDD3] bg-[#FAF7F2]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, -1)}
                              className="w-8 h-8 flex items-center justify-center text-[#1E1B18] hover:text-[#9E7B56] cursor-pointer"
                              aria-label={`Decrease quantity of ${product.name}`}
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-7 text-center text-[13px] tabular-price">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(product.id, 1)}
                              className="w-8 h-8 flex items-center justify-center text-[#1E1B18] hover:text-[#9E7B56] cursor-pointer"
                              aria-label={`Increase quantity of ${product.name}`}
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-[14px] font-medium text-[#1E1B18] tabular-price">
                            ${product.price * quantity}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Complimentary Gift Note Toggle */}
                  <div className="pt-1">
                    <label className="flex items-center gap-2.5 text-[13px] text-[#1E1B18] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={includeGiftNote}
                        onChange={(e) => setIncludeGiftNote(e.target.checked)}
                        className="accent-[#1E1B18] w-4 h-4"
                      />
                      <Gift className="w-4 h-4 text-[#9E7B56] stroke-[1.5]" />
                      <span>Add a complimentary handwritten gift note</span>
                    </label>

                    {includeGiftNote && (
                      <textarea
                        rows={3}
                        value={giftNote}
                        onChange={(e) => setGiftNote(e.target.value)}
                        placeholder="Write your dedication for our ivory cotton stationery card..."
                        className="mt-3 w-full p-3 bg-[#F3EDE4]/60 border border-[#E5DDD3] text-[13px] text-[#1E1B18] placeholder:text-[#6E665F]/75 focus:border-[#1E1B18]"
                      />
                    )}
                  </div>
                </div>
              )}
            </>
          )}

          {step === 'checkout' && (
            <form id="atelier-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-5">
              <div>
                <p className="eyebrow text-[#9E7B56] mb-3">Recipient Details</p>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1">
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Aanya Sharma"
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] focus:border-[#1E1B18]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aanya@example.com"
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] focus:border-[#1E1B18]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1">
                      Delivery Address
                    </label>
                    <input
                      type="text"
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="14 Mercer Street, Apt 4B"
                      className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] focus:border-[#1E1B18]"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1">
                        City
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="New York"
                        className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] focus:border-[#1E1B18]"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1">
                        Postal Code
                      </label>
                      <input
                        type="text"
                        required
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="10013"
                        className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] focus:border-[#1E1B18]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#E5DDD3]">
                <p className="eyebrow text-[#9E7B56] mb-3">Payment Preference</p>
                <div className="space-y-2">
                  {['Credit / Debit Card', 'Express Wallet (Apple / Google Pay)', 'Cash on Delivery'].map(
                    (method) => (
                      <label
                        key={method}
                        className={`flex items-center justify-between p-3 border cursor-pointer transition-colors ${
                          paymentMethod === method
                            ? 'border-[#1E1B18] bg-[#F3EDE4]/70'
                            : 'border-[#E5DDD3] hover:border-[#9E7B56]'
                        }`}
                      >
                        <span className="text-[13px] text-[#1E1B18]">{method}</span>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method}
                          checked={paymentMethod === method}
                          onChange={() => setPaymentMethod(method)}
                          className="accent-[#1E1B18]"
                        />
                      </label>
                    )
                  )}
                </div>
              </div>
            </form>
          )}

          {step === 'confirmed' && latestOrder && (
            <div className="py-4 space-y-6">
              <div className="p-6 bg-[#F3EDE4] border border-[#E5DDD3]">
                <div className="w-10 h-10 bg-[#1E1B18] text-[#FAF7F2] flex items-center justify-center mb-4">
                  <Check className="w-5 h-5 stroke-[1.5]" />
                </div>
                <p className="eyebrow text-[#9E7B56] mb-1">Order {latestOrder.id}</p>
                <h3 className="font-serif text-[28px] text-[#1E1B18] leading-tight">
                  Thank you, {latestOrder.customerName}
                </h3>
                <p className="mt-2 text-[13.5px] text-[#6E665F] leading-relaxed">
                  {latestOrder.status}. A confirmation has been recorded for{' '}
                  <span className="text-[#1E1B18]">{latestOrder.email}</span>.
                </p>
              </div>

              <div className="space-y-3 text-[13.5px] border-b border-[#E5DDD3] pb-5">
                <p className="eyebrow text-[#6E665F]">Order Summary</p>
                {latestOrder.items.map((item) => (
                  <div key={item.productId} className="flex justify-between gap-2">
                    <span className="text-[#1E1B18]">
                      {item.name} × {item.quantity}
                    </span>
                    <span className="tabular-price text-[#1E1B18]">
                      ${item.price * item.quantity}
                    </span>
                  </div>
                ))}
                {latestOrder.giftNote && (
                  <p className="pt-2 text-[12.5px] italic text-[#6E665F]">
                    Gift Note: &ldquo;{latestOrder.giftNote}&rdquo;
                  </p>
                )}
              </div>

              <div className="flex justify-between text-[15px] font-medium text-[#1E1B18] tabular-price">
                <span>Total Paid ({latestOrder.paymentMethod})</span>
                <span>${latestOrder.total}</span>
              </div>

              <p className="text-[12.5px] text-[#6E665F]">
                Use order reference <strong className="text-[#1E1B18]">{latestOrder.id}</strong> at
                any time under Track My Order or My Account.
              </p>
            </div>
          )}
        </div>

        {/* Drawer Footer */}
        {step === 'bag' && items.length > 0 && (
          <div className="px-6 py-5 border-t border-[#E5DDD3] bg-[#FAF7F2] space-y-4">
            <div className="space-y-2 text-[13.5px]">
              <div className="flex justify-between text-[#6E665F]">
                <span>Subtotal</span>
                <span className="tabular-price text-[#1E1B18]">${subtotal}</span>
              </div>
              <div className="flex justify-between text-[#6E665F]">
                <span>Shipping</span>
                <span className="tabular-price text-[#1E1B18]">
                  {shippingCost === 0 ? 'Complimentary' : `$${shippingCost}`}
                </span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E5DDD3] text-[15px] font-medium text-[#1E1B18]">
                <span>Estimated Total</span>
                <span className="tabular-price">${total}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="w-full py-4 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer"
            >
              Proceed to Checkout
            </button>
          </div>
        )}

        {step === 'checkout' && (
          <div className="px-6 py-5 border-t border-[#E5DDD3] bg-[#FAF7F2] space-y-3">
            <div className="flex justify-between text-[15px] font-medium text-[#1E1B18] tabular-price">
              <span>Order Total</span>
              <span>${total}</span>
            </div>
            <button
              type="submit"
              form="atelier-checkout-form"
              className="w-full py-4 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer"
            >
              Place Order · ${total}
            </button>
          </div>
        )}

        {step === 'confirmed' && (
          <div className="px-6 py-5 border-t border-[#E5DDD3] bg-[#FAF7F2]">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3.5 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer"
            >
              Continue Exploring
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
