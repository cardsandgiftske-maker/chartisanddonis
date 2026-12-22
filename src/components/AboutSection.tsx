import React from 'react';
import { Sparkles, Heart, Feather, ShieldCheck } from 'lucide-react';
import { StudioSettings } from '../types';

interface AboutSectionProps {
  settings: StudioSettings;
  onRequestQuote: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ settings, onRequestQuote }) => {
  return (
    <section className="py-16 sm:py-24 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Brand Statement Container */}
      <div className="bg-[#FAF8F5] border border-[#E8DFC9] p-8 sm:p-14 lg:p-16 relative shadow-sm">
        <div className="max-w-3xl mx-auto text-center">
          <span className="text-xs uppercase tracking-[0.25em] text-[#7A6335] font-semibold block mb-4">
            The Atelier
          </span>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#141414] tracking-tight mb-8 leading-tight">
            Crafting Tangible Memories for Unforgettable Moments
          </h2>

          <p className="font-serif italic text-xl sm:text-2xl text-[#7A6335] leading-relaxed mb-8">
            &ldquo;{settings.shortBio}&rdquo;
          </p>

          <div className="w-16 h-[1px] bg-[#C5A869] mx-auto mb-8" />

          <p className="text-sm sm:text-base text-[#554E42] font-light leading-relaxed mb-12">
            Based in the heart of Nairobi at Hazina Trade Centre, Chartis &amp; Donis bridges timeless artisanal printing with contemporary wedding aesthetics. From heavy cotton papers pressed with genuine gold foil, to precision-engraved acrylic and keepsake boxes, every commission is treated as a distinctive work of art that honors your love story.
          </p>

          {/* Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-left pt-8 border-t border-[#E8DFC9]">
            <div className="space-y-2">
              <Feather className="w-5 h-5 text-[#C5A869]" />
              <h3 className="font-serif text-lg font-medium text-[#141414]">Master Craftsmanship</h3>
              <p className="text-xs text-[#5C5549] leading-relaxed">
                Hand-deckled edges, laser-cut precision acrylic, letterpress, and hot foil debossing executed with meticulous care.
              </p>
            </div>

            <div className="space-y-2">
              <Heart className="w-5 h-5 text-[#C5A869]" />
              <h3 className="font-serif text-lg font-medium text-[#141414]">Personalized Details</h3>
              <p className="text-xs text-[#5C5549] leading-relaxed">
                Custom monograms, couple crests, bespoke wax seal stamps, and hand calligraphy honoring each guest.
              </p>
            </div>

            <div className="space-y-2">
              <ShieldCheck className="w-5 h-5 text-[#C5A869]" />
              <h3 className="font-serif text-lg font-medium text-[#141414]">Sample Proofing</h3>
              <p className="text-xs text-[#5C5549] leading-relaxed">
                We provide physical and digital proofs before production, ensuring your invitations match your exact dream palette.
              </p>
            </div>
          </div>

          <div className="mt-12">
            <button
              onClick={onRequestQuote}
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#2C2C2C] transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C5A869]" />
              <span>Discuss Your Vision With Us</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
