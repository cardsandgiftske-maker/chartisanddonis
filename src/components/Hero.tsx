import React from 'react';
import { ArrowRight, Sparkles, MapPin } from 'lucide-react';
import { StudioSettings } from '../types';

interface HeroProps {
  settings?: StudioSettings;
  onExploreWork: () => void;
  onRequestQuote: () => void;
}

export const Hero: React.FC<HeroProps> = ({ settings, onExploreWork, onRequestQuote }) => {
  return (
    <section className="relative overflow-hidden pt-12 pb-20 sm:pt-20 sm:pb-28 border-b border-[#E8DFC9]/60">
      {/* Subtle ambient decorative lighting */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-gradient-to-b from-[#EFE8D8]/50 via-transparent to-transparent blur-3xl pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Editorial Subheading / Location Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-[#D9CEB8] bg-[#FAF8F5]/80 text-[#7A6B53] text-[11px] sm:text-xs uppercase tracking-[0.2em] font-medium mb-6 animate-in fade-in duration-500">
          <MapPin className="w-3 h-3 text-[#C5A869]" />
          <span>Hazina Trade Centre &bull; Nairobi, Kenya</span>
        </div>

        {/* Brand Headline */}
        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light tracking-wide text-[#141414] uppercase mb-4 sm:mb-6 leading-[1.1]">
          CHARTIS &amp; DONIS
        </h1>

        <p className="font-serif italic text-2xl sm:text-3xl lg:text-4xl text-[#7A6335] font-normal mb-6 sm:mb-8 tracking-wide">
          Crafted Details for Beautiful Celebrations
        </p>

        {/* Short description requested */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-[#554E42] font-light leading-relaxed mb-10 sm:mb-12">
          Explore our collection of custom wedding stationery, invitations, keepsakes and event details created for our clients across Kenya and beyond.
        </p>

        {/* Primary and Secondary CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
          <button
            onClick={onExploreWork}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#2B2B2B] active:scale-[0.99] transition-all shadow-md group"
          >
            <span>Explore Our Work</span>
            <ArrowRight className="w-4 h-4 text-[#C5A869] group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onRequestQuote}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-transparent text-[#141414] border border-[#7A6B53] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#EFE8D8]/50 active:scale-[0.99] transition-all"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#C5A869]" />
            <span>Request a Quote</span>
          </button>
        </div>

        {/* Editorial Trust Badges */}
        <div className="mt-14 pt-10 border-t border-[#E8DFC9]/70 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div>
            <span className="block font-serif text-xl sm:text-2xl text-[#141414] font-medium">Bespoke Design</span>
            <span className="text-[11px] sm:text-xs text-[#7A7265] uppercase tracking-wider">Tailored to your love story</span>
          </div>
          <div>
            <span className="block font-serif text-xl sm:text-2xl text-[#141414] font-medium">Luxury Materials</span>
            <span className="text-[11px] sm:text-xs text-[#7A7265] uppercase tracking-wider">Acrylic, Cotton Rag &amp; Gold Foil</span>
          </div>
          <div>
            <span className="block font-serif text-xl sm:text-2xl text-[#141414] font-medium">Sample Gallery</span>
            <span className="text-[11px] sm:text-xs text-[#7A7265] uppercase tracking-wider">Direct quote via WhatsApp</span>
          </div>
          <div>
            <span className="block font-serif text-xl sm:text-2xl text-[#141414] font-medium">Nairobi Atelier</span>
            <span className="text-[11px] sm:text-xs text-[#7A7265] uppercase tracking-wider">In-person consultations available</span>
          </div>
        </div>
      </div>
    </section>
  );
};
