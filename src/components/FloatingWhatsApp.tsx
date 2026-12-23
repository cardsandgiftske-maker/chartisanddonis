import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { StudioSettings } from '../types';
import { getGeneralQuoteUrl } from '../services/whatsapp';
import { trackEvent } from '../services/analytics';

interface FloatingWhatsAppProps {
  settings: StudioSettings;
}

export const FloatingWhatsApp: React.FC<FloatingWhatsAppProps> = ({ settings }) => {
  const [showTooltip, setShowTooltip] = useState(true);
  const whatsAppUrl = getGeneralQuoteUrl(settings.whatsAppNumber);

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end pointer-events-auto">
      {/* Speech Bubble / Tooltip */}
      {showTooltip && (
        <div className="mb-2 bg-[#141414] text-[#FAF8F5] text-xs py-2 px-3.5 shadow-xl border border-[#C5A869]/40 flex items-center gap-2 max-w-[240px] animate-in fade-in slide-in-from-bottom-2 duration-300">
          <span className="leading-snug">
            Need a custom quote? Chat with <strong>Chartis &amp; Donis</strong>
          </span>
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-[#A8987E] hover:text-[#FAF8F5] p-0.5"
            aria-label="Dismiss message"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Floating Button */}
      <a
        href={whatsAppUrl}
        onClick={() => trackEvent('whatsapp_click', { placement: 'floating_button' })}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 bg-[#25D366] hover:bg-[#20ba59] text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-110 active:scale-95 group relative"
        aria-label="Chat on WhatsApp with Chartis & Donis"
        title="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7 fill-white text-[#25D366] group-hover:rotate-6 transition-transform" />
        <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#C5A869] border-2 border-white rounded-full" />
      </a>
    </div>
  );
};
