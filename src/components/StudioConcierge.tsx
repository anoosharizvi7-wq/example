import { useState } from 'react';
import { ArrowRight, Check, MessageSquare, Send, X } from 'lucide-react';
import { PageView, ShopNavigationTarget } from '../types/store';

interface StudioConciergeProps {
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  onNavigate: (view: PageView) => void;
  onOpenShop: (target?: ShopNavigationTarget) => void;
}

const CONCIERGE_TOPICS = [
  {
    id: 'scent',
    label: 'Scent Pairing Advice',
    answer:
      'For serene living rooms, we recommend Santal & Ambre No. 14 or Winter Wonderland. For warm festive evenings, pair Ladoo Luxe with Mini Bubble Candle Set of 4.',
    ctaLabel: 'Browse Woody & Amber',
    action: 'woody' as const,
  },
  {
    id: 'gifting',
    label: 'Weddings & Bespoke Gifting',
    answer:
      'We prepare custom ribbon colours, monogrammed stationery cards, and bespoke scent pours for wedding favours and corporate gifting starting from 25 boxes.',
    ctaLabel: 'Open Bulk & Wedding Form',
    action: 'bulk' as const,
  },
  {
    id: 'shipping',
    label: 'Shipping & Order Care',
    answer:
      'Orders above $75 qualify for complimentary studio delivery. Every candle is packed in recyclable fluted cushioning and ships within 2–3 business days.',
    ctaLabel: 'Track My Order',
    action: 'track' as const,
  },
];

export function StudioConcierge({
  isOpen,
  onToggle,
  onNavigate,
  onOpenShop,
}: StudioConciergeProps) {
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const selectedTopic = CONCIERGE_TOPICS.find((t) => t.id === selectedTopicId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setSent(true);
    setMessage('');
    setEmail('');
  };

  const handleTopicAction = (action: 'woody' | 'bulk' | 'track') => {
    onToggle(false);
    if (action === 'woody') onOpenShop({ category: 'All', scent: 'Woody & Amber' });
    else if (action === 'bulk') onNavigate('bulk-orders');
    else onNavigate('track-order');
  };

  return (
    <div className="fixed bottom-5 right-5 z-40">
      {isOpen ? (
        <div
          className="w-[calc(100vw-2.5rem)] max-w-sm bg-[#FAF7F2] border border-[#E5DDD3] shadow-[0_24px_60px_-15px_rgba(30,27,24,0.22)] flex flex-col overflow-hidden"
          role="dialog"
          aria-label="Example Atelier Studio Concierge"
        >
          {/* Header */}
          <div className="bg-[#1E1B18] text-[#FAF7F2] px-5 py-4 flex items-center justify-between">
            <div>
              <p className="eyebrow text-[#9E7B56] mb-0.5">EXAMPLE ATELIER</p>
              <h3 className="font-serif text-[22px] font-normal leading-tight">
                Studio Concierge
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onToggle(false)}
              className="w-9 h-9 flex items-center justify-center text-[#FAF7F2]/80 hover:text-[#FAF7F2] cursor-pointer"
              aria-label="Close Studio Concierge"
            >
              <X className="w-4 h-4 stroke-[1.5]" />
            </button>
          </div>

          {/* Body */}
          <div className="p-5 space-y-4 max-h-[68vh] overflow-y-auto">
            <p className="text-[13.5px] text-[#6E665F] leading-relaxed">
              Welcome to our studio desk. Select a topic for immediate atelier guidance or send a
              note directly to our chandlers.
            </p>

            {/* Topic Buttons */}
            <div className="space-y-2">
              {CONCIERGE_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() =>
                    setSelectedTopicId((prev) => (prev === topic.id ? null : topic.id))
                  }
                  className={`w-full px-4 py-2.5 text-left text-[13px] border transition-colors flex items-center justify-between cursor-pointer ${
                    selectedTopicId === topic.id
                      ? 'bg-[#F3EDE4] border-[#1E1B18] text-[#1E1B18]'
                      : 'bg-[#FAF7F2] border-[#E5DDD3] text-[#1E1B18] hover:border-[#9E7B56]'
                  }`}
                >
                  <span>{topic.label}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#9E7B56] stroke-[1.5]" />
                </button>
              ))}
            </div>

            {selectedTopic && (
              <div className="p-4 bg-[#F3EDE4] border border-[#E5DDD3] space-y-3">
                <p className="text-[13px] text-[#1E1B18] leading-relaxed">
                  {selectedTopic.answer}
                </p>
                <button
                  type="button"
                  onClick={() => handleTopicAction(selectedTopic.action)}
                  className="inline-flex items-center gap-1.5 text-[11px] tracking-[0.14em] uppercase text-[#1E1B18] hover:text-[#9E7B56] border-b border-[#1E1B18]/40 pb-0.5 cursor-pointer"
                >
                  {selectedTopic.ctaLabel}
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            )}

            {/* Direct Note Form */}
            <div className="pt-3 border-t border-[#E5DDD3]">
              <p className="eyebrow text-[#6E665F] mb-2.5">Direct Note to Studio</p>
              {sent ? (
                <div className="p-3.5 bg-[#F3EDE4] border border-[#E5DDD3] flex items-start gap-2.5 text-[13px] text-[#1E1B18]">
                  <Check className="w-4 h-4 text-[#9E7B56] shrink-0 mt-0.5" />
                  <span>
                    Your note has been received by hello@examplecandles.com. Our atelier replies
                    within one business day.
                  </span>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5DDD3] text-[13px] focus:border-[#1E1B18]"
                  />
                  <textarea
                    rows={2}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about fragrance notes, gifting, or an existing order..."
                    className="w-full px-3.5 py-2.5 bg-[#FAF7F2] border border-[#E5DDD3] text-[13px] focus:border-[#1E1B18]"
                  />
                  <button
                    type="submit"
                    className="w-full py-2.5 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] transition-colors text-[11px] tracking-[0.16em] uppercase font-medium flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 stroke-[1.5]" />
                    Send to Atelier
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => onToggle(true)}
          className="inline-flex items-center gap-2.5 px-5 py-3 bg-[#1E1B18] text-[#FAF7F2] hover:bg-[#9E7B56] border border-[#FAF7F2]/15 shadow-[0_12px_30px_-8px_rgba(30,27,24,0.38)] transition-colors duration-200 cursor-pointer"
          aria-label="Open Studio Concierge"
        >
          <MessageSquare className="w-4 h-4 stroke-[1.5] text-[#E5DDD3]" />
          <span className="text-[11px] tracking-[0.16em] uppercase font-medium whitespace-nowrap">
            Studio Concierge
          </span>
        </button>
      )}
    </div>
  );
}
