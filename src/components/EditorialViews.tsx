import { useState } from 'react';
import { ArrowLeft, Check, Flame, Mail, MapPin, Package, Phone } from 'lucide-react';
import { CRAFTSMANSHIP_PILLARS, IMAGES } from '../data/catalog';
import { OrderRecord, PageView, PolicyType, ShopNavigationTarget } from '../types/store';
import { EditorialImage } from './EditorialImage';

interface EditorialViewsProps {
  view: Exclude<PageView, 'home' | 'shop'>;
  policyType: PolicyType;
  orders: OrderRecord[];
  onBackHome: () => void;
  onOpenShop: (target?: ShopNavigationTarget) => void;
  onNavigate: (view: PageView) => void;
}

const POLICY_COPY: Record<PolicyType, { title: string; eyebrow: string; sections: { heading: string; body: string }[] }> = {
  shipping: {
    eyebrow: 'ATELIER POLICY',
    title: 'Shipping Policy',
    sections: [
      {
        heading: 'Complimentary Studio Shipping',
        body: 'All orders above $75 qualify for complimentary tracked delivery. Orders under $75 carry a flat $9 studio handling and protective packaging fee.',
      },
      {
        heading: 'Small-Batch Dispatch Window',
        body: 'Because each vessel and fluted pillar is hand-inspected and wrapped in recyclable cushioning at our atelier, parcels dispatch within 2–3 business days.',
      },
      {
        heading: 'Warm-Weather Wax Protection',
        body: 'During summer months, soy wax creations ship with insulated liners and early-week dispatch schedules to protect sculptural forms in transit.',
      },
    ],
  },
  returns: {
    eyebrow: 'ATELIER POLICY',
    title: 'Return & Refund Policy',
    sections: [
      {
        heading: 'Unused Creations',
        body: 'Unburned candles and unopened keepsake gift boxes in their original packaging may be returned within 14 days of delivery for a full refund or exchange.',
      },
      {
        heading: 'Transit Care Guarantee',
        body: 'Should any stoneware vessel or sculptural pillar arrive damaged, write to hello@examplecandles.com within 48 hours with a photograph for an immediate studio replacement.',
      },
    ],
  },
  privacy: {
    eyebrow: 'ATELIER POLICY',
    title: 'Privacy Policy',
    sections: [
      {
        heading: 'Respecting Your Quiet Space',
        body: 'We collect only the contact and delivery details required to fulfil your orders and dispatch optional studio notes. We never sell or lease client details to third parties.',
      },
      {
        heading: 'Local Preferences',
        body: 'Your shopping bag and recent order confirmations are stored locally in your browser so you may return seamlessly to your selections.',
      },
    ],
  },
  terms: {
    eyebrow: 'ATELIER POLICY',
    title: 'Terms & Conditions',
    sections: [
      {
        heading: 'Artisanal Variation',
        body: 'Minor organic variations in stoneware glaze, mineral wax tone, and botanical relief are the quiet signature of small-batch hand-pouring rather than defects.',
      },
      {
        heading: 'Safe Candle Rituals',
        body: 'Always burn candles within sight on heat-safe stone or ceramic trays, trim wicks to 5mm prior to each lighting, and keep away from drafts.',
      },
    ],
  },
};

export function EditorialViews({
  view,
  policyType,
  orders,
  onBackHome,
  onOpenShop,
  onNavigate,
}: EditorialViewsProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [trackQuery, setTrackQuery] = useState('');
  const [trackResult, setTrackResult] = useState<OrderRecord | 'not-found' | null>(null);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = trackQuery.trim().toLowerCase();
    const match = orders.find(
      (o) => o.id.toLowerCase() === cleaned || o.email.toLowerCase() === cleaned
    );
    setTrackResult(match || 'not-found');
  };

  return (
    <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 py-12 lg:py-16">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-2 text-[11px] tracking-[0.16em] uppercase text-[#6E665F] hover:text-[#1E1B18] transition-colors mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5 stroke-[1.5]" />
        Return to Atelier
      </button>

      {/* OUR STORY */}
      {view === 'our-story' && (
        <div className="space-y-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="eyebrow text-[#9E7B56] mb-3">OUR STORY · EXAMPLE ATELIER</p>
              <h1 className="font-serif text-[42px] sm:text-[54px] font-normal text-[#1E1B18] leading-[1.06] mb-6">
                Little Details, Beautiful Moments.
              </h1>
              <p className="text-[15.5px] text-[#6E665F] leading-[1.8] mb-5">
                Born from a shared reverence for European apothecary restraint and heirloom Indian
                botanical craft, Example Atelier began at a single sunlit stone workbench with a
                brass pouring pitcher and six raw fragrance accords.
              </p>
              <p className="text-[15.5px] text-[#6E665F] leading-[1.8]">
                Every vessel, fluted pillar, and ribboned gift box is still poured by hand in
                measured batches—using 100% pure soy and plant waxes, phthalate-free fine botanical
                oils, and unbleached cotton or FSC-certified wooden wicks.
              </p>
            </div>
            <div className="lg:col-span-7 min-h-[380px] border border-[#E5DDD3] bg-[#F3EDE4] overflow-hidden">
              <EditorialImage
                src={IMAGES.studioPouring}
                alt="Hand-pouring small-batch soy wax at Example Atelier"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[#E5DDD3] divide-y md:divide-y-0 md:divide-x divide-[#E5DDD3]">
            {CRAFTSMANSHIP_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.number}
                className={`py-10 ${idx === 0 ? 'md:pr-10' : idx === 1 ? 'md:px-10' : 'md:pl-10'}`}
              >
                <p className="font-serif text-[34px] text-[#9E7B56] mb-4">{pillar.number}</p>
                <h2 className="font-serif text-[26px] text-[#1E1B18] mb-3">{pillar.title}</h2>
                <p className="text-[14.5px] text-[#6E665F] leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-6 bg-[#F3EDE4] border border-[#E5DDD3] p-8 sm:p-12">
            <div>
              <p className="eyebrow text-[#9E7B56] mb-2">EXPERIENCE THE COLLECTION</p>
              <h2 className="font-serif text-[32px] text-[#1E1B18]">
                Explore all 20 small-batch creations
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onOpenShop({ category: 'All', scent: 'All' })}
              className="px-8 py-4 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer"
            >
              Shop Catalogue (20)
            </button>
          </div>
        </div>
      )}

      {/* ABOUT US */}
      {view === 'about' && (
        <div className="space-y-16">
          <div className="max-w-3xl">
            <p className="eyebrow text-[#9E7B56] mb-3">ABOUT EXAMPLE</p>
            <h1 className="font-serif text-[42px] sm:text-[54px] font-normal text-[#1E1B18] leading-[1.06] mb-6">
              Quiet Architecture for Living Spaces
            </h1>
            <p className="text-[16px] text-[#6E665F] leading-[1.8]">
              Example (@example_candle) is an independent home fragrance atelier dedicated to slow
              craft, clean ingredients, and tactile presentation. We design candles that look as
              composed unlit on a travertine console as they feel glowing through an unhurried
              evening.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            <div className="aspect-[4/3] border border-[#E5DDD3] bg-[#F3EDE4] overflow-hidden">
              <EditorialImage
                src={IMAGES.ceramicHero}
                alt="Sunlit stoneware candle on travertine stone"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="bg-[#F3EDE4] border border-[#E5DDD3] p-8 sm:p-12 flex flex-col justify-center space-y-6">
              <p className="eyebrow text-[#9E7B56]">OUR STANDARDS</p>
              <ul className="space-y-4 text-[15px] text-[#1E1B18]">
                <li className="pb-4 border-b border-[#E5DDD3]">
                  <span className="font-serif text-[22px] block mb-1">Clean-Burning Soy &amp; Plant Wax</span>
                  <span className="text-[#6E665F] text-[14px]">
                    Zero paraffin, zero synthetic dyes, and slow-melting formulations that honour indoor air quality.
                  </span>
                </li>
                <li className="pb-4 border-b border-[#E5DDD3]">
                  <span className="font-serif text-[22px] block mb-1">Phthalate-Free Botanical Oils</span>
                  <span className="text-[#6E665F] text-[14px]">
                    Layered top, heart, and base accords inspired by Mysore sandalwood, crushed cardamom, olive leaf, and silver fir.
                  </span>
                </li>
                <li>
                  <span className="font-serif text-[22px] block mb-1">Reusable Vessels &amp; Keepsake Boxes</span>
                  <span className="text-[#6E665F] text-[14px]">
                    Matte ceramic tumblers, hammered brass bowls, and linen boxes crafted to outlive the final burn.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* CANDLE CARE GUIDE */}
      {view === 'candle-care' && (
        <div className="max-w-4xl space-y-12">
          <div>
            <p className="eyebrow text-[#9E7B56] mb-3">ATELIER RITUALS</p>
            <h1 className="font-serif text-[42px] sm:text-[52px] font-normal text-[#1E1B18] leading-[1.08] mb-4">
              Candle Care Guide
            </h1>
            <p className="text-[15.5px] text-[#6E665F] leading-relaxed">
              Thoughtful maintenance preserves scent throw, prevents tunnelling, and extends the
              burn life of every small-batch vessel and sculptural pillar.
            </p>
          </div>

          <div className="divide-y divide-[#E5DDD3] border-y border-[#E5DDD3]">
            {[
              {
                step: '01',
                title: 'Establish the First Memory Burn',
                body: 'On the first lighting of any ceramic or brass vessel, allow the liquid wax pool to reach the inner edge (typically 2 to 3 hours). This prevents tunnelling on future burns.',
              },
              {
                step: '02',
                title: 'Trim the Wick to 5mm Every Time',
                body: 'Before relighting, trim cotton wicks to 5mm with a wick trimmer. For crackling wooden wicks, gently pinch away charred wood ash once completely cool.',
              },
              {
                step: '03',
                title: 'Caring for Sculptural Pillars & Bubbles',
                body: 'Always remove decorative satin ribbons prior to lighting. Rest sculptural fluted pillars and bubble cubes on a flat, heat-safe travertine or stoneware dish.',
              },
              {
                step: '04',
                title: 'Extinguish Gently & Repurpose',
                body: 'Use a snuffer or dip the wick briefly to avoid after-smoke. Once 1cm of wax remains, wash your ceramic or brass vessel gently in warm soapy water to reuse as a keepsake object.',
              },
            ].map((item) => (
              <div key={item.step} className="py-8 grid grid-cols-1 sm:grid-cols-[80px_1fr] gap-4">
                <span className="font-serif text-[32px] text-[#9E7B56] leading-none">
                  {item.step}
                </span>
                <div>
                  <h2 className="font-serif text-[26px] text-[#1E1B18] mb-2">{item.title}</h2>
                  <p className="text-[14.5px] text-[#6E665F] leading-[1.75]">{item.body}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="p-6 bg-[#F3EDE4] border border-[#E5DDD3] flex items-center gap-4">
            <Flame className="w-5 h-5 text-[#9E7B56] shrink-0 stroke-[1.5]" />
            <p className="text-[14px] text-[#1E1B18]">
              Need advice for a specific vessel or wooden wick? Reach us anytime at{' '}
              <span className="underline">hello@examplecandles.com</span>.
            </p>
          </div>
        </div>
      )}

      {/* BULK & WEDDING ORDERS */}
      {view === 'bulk-orders' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 space-y-6">
            <p className="eyebrow text-[#9E7B56]">BESPOKE CELEBRATIONS</p>
            <h1 className="font-serif text-[42px] sm:text-[50px] font-normal text-[#1E1B18] leading-[1.08]">
              Bulk &amp; Wedding Orders
            </h1>
            <p className="text-[15px] text-[#6E665F] leading-[1.8]">
              We partner with couples, hosts, interior stylists, and luxury brands to craft
              custom ribboned keepsake boxes, monogrammed stationery inserts, and bespoke scent
              pairings for orders of 25 pieces and above.
            </p>
            <div className="aspect-[4/3] border border-[#E5DDD3] overflow-hidden bg-[#F3EDE4]">
              <EditorialImage
                src={IMAGES.luxuryGiftBox}
                alt="Luxury ribboned wedding keepsake gift box"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F3EDE4] border border-[#E5DDD3] p-8 sm:p-10">
            {formSubmitted ? (
              <div className="py-10 space-y-4">
                <div className="w-10 h-10 bg-[#1E1B18] text-[#FAF7F2] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-[32px] text-[#1E1B18]">
                  Celebration Enquiry Received
                </h2>
                <p className="text-[14.5px] text-[#6E665F] leading-relaxed">
                  Thank you for writing to Example Atelier. Our bespoke gifting concierge will
                  respond within 24 hours with sample options, ribbon swatches, and tiered pricing.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="text-[12px] tracking-[0.15em] uppercase text-[#1E1B18] border-b border-[#1E1B18] pb-0.5 cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setFormSubmitted(true);
                }}
                className="space-y-5"
              >
                <p className="eyebrow text-[#9E7B56]">Request a Bespoke Proposal</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1.5">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] focus:border-[#1E1B18]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] focus:border-[#1E1B18]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1.5">
                      Occasion
                    </label>
                    <select className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] focus:border-[#1E1B18]">
                      <option>Wedding Favours &amp; Welcome Boxes</option>
                      <option>Festive &amp; Diwali Gifting</option>
                      <option>Corporate &amp; Client Hampers</option>
                      <option>Housewarming / Milestone Celebration</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1.5">
                      Estimated Quantity
                    </label>
                    <select className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] focus:border-[#1E1B18]">
                      <option>25 – 50 Pieces</option>
                      <option>50 – 150 Pieces</option>
                      <option>150 – 300 Pieces</option>
                      <option>300+ Pieces</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1.5">
                    Event Date, Scent Preferences &amp; Ribbon Notes
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tell us about your celebration date, preferred scents, or monogramming requests..."
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] focus:border-[#1E1B18]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-8 py-4 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer"
                >
                  Request Bespoke Consultation
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* CONTACT US */}
      {view === 'contact' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="eyebrow text-[#9E7B56]">CONTACT US</p>
            <h1 className="font-serif text-[42px] sm:text-[50px] font-normal text-[#1E1B18] leading-[1.08]">
              Write to the Studio
            </h1>
            <p className="text-[15px] text-[#6E665F] leading-[1.8]">
              Whether you are seeking scent guidance, tracking an order, or arranging private
              atelier gifting, we welcome your message.
            </p>

            <div className="pt-4 space-y-4 border-t border-[#E5DDD3] text-[14px] text-[#1E1B18]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#9E7B56] mt-1 shrink-0 stroke-[1.5]" />
                <span>24 Rue de l&apos;Atelier &amp; Kala Ghoda Studio · Open Mon–Sat, 10:00–18:00</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#9E7B56] shrink-0 stroke-[1.5]" />
                <span>hello@examplecandles.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#9E7B56] shrink-0 stroke-[1.5]" />
                <span className="tabular-price">+1 (212) 555-0194</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 bg-[#F3EDE4] border border-[#E5DDD3] p-8 sm:p-10">
            {formSubmitted ? (
              <div className="py-10 space-y-4">
                <div className="w-10 h-10 bg-[#1E1B18] text-[#FAF7F2] flex items-center justify-center">
                  <Check className="w-5 h-5" />
                </div>
                <h2 className="font-serif text-[32px] text-[#1E1B18]">Message Sent</h2>
                <p className="text-[14.5px] text-[#6E665F]">
                  Thank you for reaching out. Our studio desk replies within one business day.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="text-[12px] tracking-[0.14em] uppercase border-b border-[#1E1B18] pb-0.5 cursor-pointer"
                >
                  Send Another Note
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setFormSubmitted(true);
                }}
                className="space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1.5">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1.5">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1.5">
                    Subject
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Order enquiry, scent recommendation, press..."
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.12em] text-[#6E665F] mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    required
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px]"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-4 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      )}

      {/* TRACK MY ORDER */}
      {view === 'track-order' && (
        <div className="max-w-2xl space-y-8">
          <div>
            <p className="eyebrow text-[#9E7B56] mb-3">CUSTOMER SUPPORT</p>
            <h1 className="font-serif text-[42px] sm:text-[50px] font-normal text-[#1E1B18] leading-[1.08] mb-3">
              Track My Order
            </h1>
            <p className="text-[15px] text-[#6E665F] leading-relaxed">
              Enter your Example Atelier order reference (e.g. EX-2026-1042) or the email address
              used at checkout.
            </p>
          </div>

          <form onSubmit={handleTrackSubmit} className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              required
              value={trackQuery}
              onChange={(e) => setTrackQuery(e.target.value)}
              placeholder="Order reference or email address"
              className="flex-1 px-4 py-3.5 bg-[#FAF7F2] border border-[#E5DDD3] text-[14px] focus:border-[#1E1B18]"
            />
            <button
              type="submit"
              className="px-8 py-3.5 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer whitespace-nowrap"
            >
              Locate Order
            </button>
          </form>

          {trackResult === 'not-found' && (
            <div className="p-6 bg-[#F3EDE4] border border-[#E5DDD3] text-[14px] text-[#6E665F]">
              No matching order was found on this device. Place a checkout order in your Shopping
              Bag to test live order confirmation and tracking, or check{' '}
              <button
                type="button"
                onClick={() => onNavigate('account')}
                className="text-[#1E1B18] underline cursor-pointer"
              >
                My Account &amp; Orders
              </button>
              .
            </div>
          )}

          {trackResult && trackResult !== 'not-found' && (
            <div className="p-7 bg-[#F3EDE4] border border-[#E5DDD3] space-y-4">
              <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-4">
                <div>
                  <p className="eyebrow text-[#9E7B56]">Order {trackResult.id}</p>
                  <p className="font-serif text-[26px] text-[#1E1B18] mt-0.5">
                    {trackResult.status}
                  </p>
                </div>
                <Package className="w-6 h-6 text-[#9E7B56] stroke-[1.5]" />
              </div>
              <p className="text-[13.5px] text-[#6E665F]">
                Placed on {trackResult.createdAt} · Delivering to {trackResult.address},{' '}
                {trackResult.city} {trackResult.postalCode}
              </p>
              <div className="space-y-1.5 text-[14px] pt-2">
                {trackResult.items.map((item) => (
                  <div key={item.productId} className="flex justify-between">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <span className="tabular-price">${item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-[#E5DDD3] flex justify-between font-medium text-[15px] tabular-price">
                <span>Total</span>
                <span>${trackResult.total}</span>
              </div>
            </div>
          )}
        </div>
      )}

      {/* MY ACCOUNT & ORDERS */}
      {view === 'account' && (
        <div className="max-w-4xl space-y-10">
          <div className="border-b border-[#E5DDD3] pb-8">
            <p className="eyebrow text-[#9E7B56] mb-3">CLIENT PROFILE</p>
            <h1 className="font-serif text-[42px] sm:text-[50px] font-normal text-[#1E1B18] leading-[1.08]">
              My Account &amp; Orders
            </h1>
            <p className="mt-2.5 text-[15px] text-[#6E665F]">
              View your recent Example Atelier acquisitions and saved delivery receipts.
            </p>
          </div>

          {orders.length === 0 ? (
            <div className="p-10 bg-[#F3EDE4] border border-[#E5DDD3] text-center space-y-4">
              <p className="font-serif text-[28px] text-[#1E1B18]">No orders placed yet</p>
              <p className="text-[14px] text-[#6E665F] max-w-md mx-auto">
                Your completed orders and studio receipts will appear here immediately after
                checkout.
              </p>
              <button
                type="button"
                onClick={() => onOpenShop({ category: 'All', scent: 'All' })}
                className="px-7 py-3.5 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[12px] tracking-[0.16em] uppercase font-medium cursor-pointer"
              >
                Explore Complete Shop Catalogue (20)
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-6 sm:p-8 bg-[#F3EDE4]/70 border border-[#E5DDD3] space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-[#E5DDD3]">
                    <div>
                      <p className="eyebrow text-[#9E7B56]">
                        {order.id} · {order.createdAt}
                      </p>
                      <p className="font-serif text-[24px] text-[#1E1B18] mt-1">{order.status}</p>
                    </div>
                    <p className="text-[18px] font-medium text-[#1E1B18] tabular-price">
                      ${order.total}
                    </p>
                  </div>

                  <div className="space-y-2 text-[14px]">
                    {order.items.map((item) => (
                      <div key={item.productId} className="flex justify-between">
                        <span className="text-[#1E1B18]">
                          {item.name} × {item.quantity}
                        </span>
                        <span className="text-[#6E665F] tabular-price">
                          ${item.price * item.quantity}
                        </span>
                      </div>
                    ))}
                  </div>
                  <p className="text-[12.5px] text-[#6E665F] pt-2">
                    Recipient: {order.customerName} ({order.email}) · {order.address}, {order.city}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* POLICIES */}
      {view === 'policy' && (
        <div className="max-w-3xl space-y-10">
          <div className="pb-6 border-b border-[#E5DDD3]">
            <p className="eyebrow text-[#9E7B56] mb-3">{POLICY_COPY[policyType].eyebrow}</p>
            <h1 className="font-serif text-[42px] sm:text-[50px] font-normal text-[#1E1B18] leading-[1.08]">
              {POLICY_COPY[policyType].title}
            </h1>
          </div>
          <div className="space-y-8">
            {POLICY_COPY[policyType].sections.map((section) => (
              <div key={section.heading}>
                <h2 className="font-serif text-[26px] text-[#1E1B18] mb-2">{section.heading}</h2>
                <p className="text-[15px] text-[#6E665F] leading-[1.8]">{section.body}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
