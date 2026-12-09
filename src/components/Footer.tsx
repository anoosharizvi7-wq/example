import { useState } from 'react';
import { Check, Facebook, Instagram, MessageCircle } from 'lucide-react';
import { PageView, PolicyType, ShopNavigationTarget } from '../types/store';

interface FooterProps {
  onOpenShop: (target?: ShopNavigationTarget) => void;
  onNavigate: (view: PageView) => void;
  onOpenPolicy: (policy: PolicyType) => void;
  onOpenConcierge: () => void;
}

export function Footer({
  onOpenShop,
  onNavigate,
  onOpenPolicy,
  onOpenConcierge,
}: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="w-full">
      {/* 12A. Pre-Footer Dispatch Band ("ATELIER DISPATCH — Notes from the Studio") */}
      <section className="w-full bg-[#F3EDE4] border-t border-[#E5DDD3]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-16 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#9E7B56] mb-2.5">ATELIER DISPATCH</p>
            <h2 className="font-serif text-[32px] sm:text-[38px] font-normal text-[#1E1B18] leading-tight">
              Notes from the Studio
            </h2>
            <p className="mt-2.5 text-[14.5px] text-[#6E665F] max-w-lg leading-relaxed">
              Receive quiet seasonal invitations, small-batch pour announcements, and candle care
              notes from our workshop.
            </p>
          </div>

          <div className="lg:col-span-6">
            {subscribed ? (
              <div className="flex items-center gap-3 px-5 py-4 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] text-[#1E1B18]">
                <Check className="w-4 h-4 text-[#9E7B56] shrink-0" />
                <span>Thank you for joining the Example Atelier dispatch.</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3 lg:justify-end"
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 max-w-md px-4 py-3.5 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] text-[#1E1B18] placeholder:text-[#6E665F]/75 focus:border-[#1E1B18]"
                />
                <button
                  type="submit"
                  className="px-8 py-3.5 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* 12B. 5-Column Dark Editorial Footer */}
      <div className="w-full bg-[#1E1B18] text-[#FAF7F2]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-16 lg:py-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div>
              <p className="font-serif text-[26px] tracking-[0.22em] text-[#FAF7F2] leading-none">
                EXAMPLE
              </p>
              <p className="text-[9.5px] tracking-[0.34em] uppercase text-[#9E7B56] mt-1.5">
                ATELIER
              </p>
            </div>
            <p className="font-serif italic text-[19px] text-[#E5DDD3]">
              &ldquo;Little Details, Beautiful Moments.&rdquo;
            </p>
            <div className="text-[13px] text-[#E5DDD3]/75 space-y-1.5 leading-relaxed pt-1">
              <p>24 Rue de l&apos;Atelier &amp; Kala Ghoda Studio</p>
              <p>hello@examplecandles.com</p>
              <p className="tabular-price">+1 (212) 555-0194</p>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              {[
                { label: 'Instagram', icon: Instagram, action: () => onNavigate('home') },
                { label: 'Facebook', icon: Facebook, action: () => onNavigate('home') },
                {
                  label: 'Pinterest',
                  icon: () => (
                    <span className="font-serif text-[14px] leading-none font-medium">P</span>
                  ),
                  action: () => onNavigate('home'),
                },
                { label: 'WhatsApp Concierge', icon: MessageCircle, action: onOpenConcierge },
              ].map((social) => {
                const IconComp = social.icon;
                return (
                  <button
                    key={social.label}
                    type="button"
                    onClick={social.action}
                    aria-label={social.label}
                    className="w-9 h-9 border border-[#FAF7F2]/20 flex items-center justify-center text-[#FAF7F2]/80 hover:border-[#9E7B56] hover:text-[#9E7B56] transition-colors cursor-pointer"
                  >
                    <IconComp className="w-4 h-4 stroke-[1.5]" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Column 2: Shop & Collections */}
          <div className="lg:col-span-2">
            <p className="eyebrow text-[#9E7B56] mb-5">Shop &amp; Collections</p>
            <ul className="space-y-2.5 text-[13px] text-[#E5DDD3]/80">
              {[
                { label: 'Shop All (20)', target: { category: 'All' as const, scent: 'All' as const } },
                { label: 'Candles', target: { category: 'Candles' as const, scent: 'All' as const } },
                { label: 'Gift Sets', target: { category: 'Gift Sets' as const, scent: 'All' as const } },
                { label: 'Bath & Body (Preview)', target: { category: 'Bath & Body' as const, scent: 'All' as const } },
                { label: 'Festive Collection', target: { category: 'Festive' as const, scent: 'All' as const } },
                { label: 'Sculptural Collection', target: { category: 'Sculptural' as const, scent: 'All' as const } },
                { label: 'Premium Gift Collection', target: { category: 'Premium Gift' as const, scent: 'All' as const } },
                { label: 'Botanical', target: { category: 'All' as const, scent: 'Botanical' as const } },
                { label: 'Woody & Amber', target: { category: 'All' as const, scent: 'Woody & Amber' as const } },
                { label: 'Floral & Citrus', target: { category: 'All' as const, scent: 'Floral & Citrus' as const } },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onOpenShop(link.target)}
                    className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: About Example */}
          <div className="lg:col-span-2">
            <p className="eyebrow text-[#9E7B56] mb-5">About Example</p>
            <ul className="space-y-2.5 text-[13px] text-[#E5DDD3]/80">
              {[
                { label: 'Our Story', view: 'our-story' as const },
                { label: 'About Us', view: 'about' as const },
                { label: 'Craftsmanship', view: 'our-story' as const },
                { label: 'Candle Care Guide', view: 'candle-care' as const },
                { label: 'Contact Us', view: 'contact' as const },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.view)}
                    className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Customer Support */}
          <div className="lg:col-span-2">
            <p className="eyebrow text-[#9E7B56] mb-5">Customer Support</p>
            <ul className="space-y-2.5 text-[13px] text-[#E5DDD3]/80">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('track-order')}
                  className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                >
                  Track My Order
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('account')}
                  className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                >
                  My Account &amp; Orders
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenConcierge}
                  className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                >
                  Studio Concierge
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('bulk-orders')}
                  className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                >
                  Bulk &amp; Wedding Orders
                </button>
              </li>
            </ul>
          </div>

          {/* Column 5: Policies */}
          <div className="lg:col-span-2">
            <p className="eyebrow text-[#9E7B56] mb-5">Policies</p>
            <ul className="space-y-2.5 text-[13px] text-[#E5DDD3]/80">
              {[
                { label: 'Shipping Policy', policy: 'shipping' as const },
                { label: 'Return & Refund Policy', policy: 'returns' as const },
                { label: 'Privacy Policy', policy: 'privacy' as const },
                { label: 'Terms & Conditions', policy: 'terms' as const },
              ].map((link) => (
                <li key={link.label}>
                  <button
                    type="button"
                    onClick={() => onOpenPolicy(link.policy)}
                    className="hover:text-[#FAF7F2] transition-colors text-left cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Payment Badges Bar */}
        <div className="border-t border-[#FAF7F2]/12">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#E5DDD3]/65">
            <p>© 2026 Example Atelier. All rights reserved.</p>
            <div className="flex flex-wrap items-center gap-4 text-[11px] tracking-[0.12em] uppercase text-[#E5DDD3]/70">
              <span>Visa</span>
              <span aria-hidden="true">·</span>
              <span>Mastercard</span>
              <span aria-hidden="true">·</span>
              <span>Amex</span>
              <span aria-hidden="true">·</span>
              <span>Apple Pay</span>
              <span aria-hidden="true">·</span>
              <span>Shop Pay</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
