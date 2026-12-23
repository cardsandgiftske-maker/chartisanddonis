import React from 'react';
import { Lock, Heart, ArrowUp } from 'lucide-react';
import { ActiveView, Category, StudioSettings } from '../types';

interface FooterProps {
  categories: Category[];
  settings: StudioSettings;
  setActiveView: (view: ActiveView) => void;
  onSelectCategory: (categoryId: string) => void;
  onRequestQuote: () => void;
  onOpenAdmin: () => void;
  isAdmin: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  categories,
  settings,
  setActiveView,
  onSelectCategory,
  onRequestQuote,
  onOpenAdmin,
  isAdmin,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#141414] text-[#FAF8F5] border-t border-[#2B2B2B] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-14 border-b border-[#2C2C2C]">
          {/* Brand Col */}
          <div className="lg:col-span-4 space-y-4">
            <span className="font-serif text-3xl font-light tracking-wider text-[#FAF8F5] block">
              CHARTIS &amp; DONIS
            </span>
            <span className="text-xs uppercase tracking-[0.25em] text-[#C5A869] font-medium block">
              {settings.tagline}
            </span>
            <p className="text-xs text-[#A8987E] leading-relaxed max-w-sm pt-2 font-light">
              A bespoke Nairobi design studio creating artisanal wedding stationery, luxury invitations, custom acrylic keepsakes, and event details.
            </p>
            <div className="pt-2 text-xs text-[#7A7265]">
              <span className="block text-[#FAF8F5] font-medium">{settings.address}</span>
              <span>{settings.floor} &bull; {settings.city}, {settings.country}</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2 space-y-3">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#E8DFC9] block mb-4">
              Navigation
            </span>
            <ul className="space-y-2 text-xs text-[#A8987E]">
              <li>
                <button
                  onClick={() => {
                    setActiveView('home');
                    scrollToTop();
                  }}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('work');
                    scrollToTop();
                  }}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Our Work
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('showroom');
                    scrollToTop();
                  }}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Wedding Minisites
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('collection');
                    scrollToTop();
                  }}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Signature Collection
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('categories');
                    scrollToTop();
                  }}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Categories
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('about');
                    scrollToTop();
                  }}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  About Atelier
                </button>
              </li>
              <li>
                <button
                  onClick={() => {
                    setActiveView('contact');
                    scrollToTop();
                  }}
                  className="hover:text-[#FAF8F5] transition-colors"
                >
                  Contact &amp; Visit
                </button>
              </li>
            </ul>
          </div>

          {/* Categories col */}
          <div className="lg:col-span-3 space-y-3">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#E8DFC9] block mb-4">
              Portfolio Categories
            </span>
            <ul className="grid grid-cols-1 gap-2 text-xs text-[#A8987E]">
              {categories.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => {
                      onSelectCategory(cat.id);
                      scrollToTop();
                    }}
                    className="hover:text-[#C5A869] transition-colors truncate text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Atelier Contact & Admin trigger */}
          <div className="lg:col-span-3 space-y-4">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#E8DFC9] block mb-4">
              Studio Enquiries
            </span>
            <p className="text-xs text-[#A8987E] leading-relaxed font-light">
              Ready to create your invitations? Request a custom quote sheet tailored to your event date and guest list.
            </p>
            <button
              onClick={onRequestQuote}
              className="w-full py-2.5 px-4 bg-[#C5A869] text-[#141414] text-xs uppercase tracking-widest font-semibold hover:bg-[#D4BC82] transition-colors"
            >
              Request a Quote
            </button>

            <div className="pt-3 flex items-center justify-between text-xs text-[#7A7265]">
              <button
                onClick={onOpenAdmin}
                className="inline-flex items-center gap-1.5 hover:text-[#E8DFC9] transition-colors text-[11px]"
              >
                <Lock className="w-3 h-3" />
                <span>{isAdmin ? 'Admin Dashboard (Active)' : 'Studio Manager Portal'}</span>
              </button>

              <button
                onClick={scrollToTop}
                className="p-1.5 hover:text-[#FAF8F5] transition-colors"
                title="Scroll to top"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-[#7A7265] gap-4">
          <p>
            &copy; {new Date().getFullYear()} {settings.businessName}. All rights reserved. Hazina Trade Centre, Nairobi.
          </p>
          <p className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3 h-3 text-[#C5A869] fill-[#C5A869]" />
            <span>for bespoke celebrations in Kenya &amp; worldwide</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
