import React, { useState } from 'react';
import { X, MessageCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Category, QuoteRequest, StudioSettings } from '../types';
import { getGeneralQuoteUrl, getStructuredQuoteUrl } from '../services/whatsapp';
import { trackEvent } from '../services/analytics';

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  categories: Category[];
  settings: StudioSettings;
  prefilledProjectTitle?: string;
}

export const QuoteModal: React.FC<QuoteModalProps> = ({
  isOpen,
  onClose,
  categories,
  settings,
  prefilledProjectTitle,
}) => {
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  if (!isOpen) return null;

  const toggleCategory = (catName: string) => {
    setSelectedCategories((prev) =>
      prev.includes(catName) ? prev.filter((c) => c !== catName) : [...prev, catName]
    );
  };

  const handleLaunchWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();

    const request: QuoteRequest = {
      clientName: clientName || 'Prospective Bride/Groom/Planner',
      clientPhone,
      eventDate,
      guestCount,
      categoriesNeeded: selectedCategories,
      specificProject: prefilledProjectTitle,
      notes,
    };

    trackEvent('generate_lead', { method: 'whatsapp', form_name: 'custom_quotation', selected_category_count: selectedCategories.length, has_event_date: Boolean(eventDate), has_guest_count: Boolean(guestCount) });
    const url = getStructuredQuoteUrl(settings.whatsAppNumber, request);

    // Trigger celebratory confetti
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#C5A869', '#141414', '#E8DFC9'],
      });
    } catch {
      // safe fallback
    }

    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  const handleQuickWhatsApp = () => {
    trackEvent('whatsapp_click', { placement: 'quotation_quick_chat', has_project_context: Boolean(prefilledProjectTitle) });
    const url = getGeneralQuoteUrl(settings.whatsAppNumber, prefilledProjectTitle);
    window.open(url, '_blank', 'noopener,noreferrer');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-[#FAF8F5] w-full max-w-xl border border-[#E8DFC9] shadow-2xl p-6 sm:p-8 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 p-2 text-[#7A7265] hover:text-[#141414] transition-colors"
          aria-label="Close quote modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#EFE8D8] text-[#7A6335] text-[10px] uppercase tracking-widest font-semibold mb-2">
            <Sparkles className="w-3 h-3 text-[#C5A869]" />
            <span>Chartis &amp; Donis Atelier</span>
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#141414] font-medium">
            Request a Custom Quotation
          </h2>
          <p className="text-xs text-[#554E42] mt-1 font-light">
            Share your celebration vision with our Nairobi design studio. We will open WhatsApp with your project summary ready to send.
          </p>
        </div>

        {prefilledProjectTitle && (
          <div className="mb-5 p-3 bg-[#F5F2EB] border border-[#E8DFC9] flex items-center justify-between text-xs text-[#141414]">
            <span>
              <strong>Inquiring about:</strong> {prefilledProjectTitle}
            </span>
          </div>
        )}

        {/* Quick option */}
        <div className="mb-6 p-4 bg-[#141414] text-[#FAF8F5] flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-left">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#E8DFC9] block">
              In a hurry?
            </span>
            <span className="text-[11px] text-[#A8987E]">
              Chat directly with our studio team on WhatsApp now.
            </span>
          </div>
          <button
            type="button"
            onClick={handleQuickWhatsApp}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#25D366] text-[#0A2E12] font-semibold text-xs tracking-wider uppercase rounded-none hover:bg-[#20bd5a] transition-colors shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Instant WhatsApp Chat</span>
          </button>
        </div>

        <div className="relative flex py-2 items-center mb-5">
          <div className="flex-grow border-t border-[#E8DFC9]" />
          <span className="flex-shrink mx-3 text-[10px] uppercase tracking-widest text-[#7A7265]">
            Or provide celebration details
          </span>
          <div className="flex-grow border-t border-[#E8DFC9]" />
        </div>

        {/* Detailed Form */}
        <form onSubmit={handleLaunchWhatsApp} className="space-y-4 text-left" aria-label="Custom quotation request">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Your Name
              </label>
              <input
                type="text"
                required
                autoComplete="name"
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="e.g. Jacinta & Maurice"
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Phone / WhatsApp (Optional)
              </label>
              <input
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={clientPhone}
                onChange={(e) => setClientPhone(e.target.value)}
                placeholder="e.g. +254 7..."
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Estimated Event Date
              </label>
              <input
                type="date"
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                placeholder="e.g. December 2026"
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
                Estimated Guest Count
              </label>
              <input
                type="number"
                min="1"
                inputMode="numeric"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder="e.g. 150 guests"
                className="w-full bg-[#FAF8F5] border border-[#D9CEB8] px-3.5 py-2.5 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
              />
            </div>
          </div>

          {/* Categories needed checkboxes */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-2">
              Stationery &amp; Details Needed
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {categories.map((cat) => {
                const isSelected = selectedCategories.includes(cat.name);
                return (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => toggleCategory(cat.name)}
                    className={`text-left px-2.5 py-1.5 text-[11px] border transition-all flex items-center justify-between ${
                      isSelected
                        ? 'bg-[#141414] text-[#FAF8F5] border-[#141414]'
                        : 'bg-[#FAF8F5] text-[#5C5549] border-[#D9CEB8] hover:border-[#141414]'
                    }`}
                  >
                    <span className="truncate">{cat.name.replace('Wedding ', '')}</span>
                    {isSelected && <CheckCircle2 className="w-3 h-3 text-[#C5A869] shrink-0 ml-1" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs uppercase tracking-wider font-semibold text-[#141414] mb-1">
              Design Notes, Colours or Themes
            </label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="e.g. Emerald green and champagne gold with frosted acrylic invitations..."
              className="w-full bg-[#FAF8F5] border border-[#D9CEB8] p-3 text-xs text-[#141414] focus:outline-none focus:border-[#C5A869]"
            />
          </div>

          <p className="text-[11px] leading-relaxed text-[#7A7265]">Your details will be added to a WhatsApp message for our team. Review it and tap Send in WhatsApp to submit your request. No payment is taken on this form.</p>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#2C2C2C] active:scale-[0.99] transition-all shadow-md mt-2"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" />
            <span>Send Quotation Request via WhatsApp</span>
          </button>
        </form>
      </div>
    </div>
  );
};
