import React, { useState } from 'react';
import { Menu, X, MessageCircle, Lock, Search } from 'lucide-react';
import { ActiveView, Category, StudioSettings } from '../types';

interface HeaderProps {
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  categories?: Category[];
  settings: StudioSettings;
  onSelectCategory?: (categoryId: string) => void;
  onRequestQuote: () => void;
  onOpenSearch?: () => void;
  isAdmin: boolean;
  onOpenAdmin: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeView,
  setActiveView,
  categories,
  settings,
  onSelectCategory,
  onRequestQuote,
  onOpenSearch,
  isAdmin,
  onOpenAdmin,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; view: ActiveView }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Shop', view: 'work' },
    { label: 'Wedding Minisites', view: 'showroom' },
    { label: 'Wedding Collection', view: 'collection' },
    { label: 'Categories', view: 'categories' },
    { label: 'About', view: 'about' },
    { label: 'Contact', view: 'contact' },
  ];

  const handleNavClick = (view: ActiveView) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E8DFC9]/60 transition-all duration-300">
      {/* Editorial Announcement Bar */}
      <div className="bg-[#141414] text-[#E8DFC9] px-4 py-1.5 text-center text-xs tracking-widest uppercase font-sans font-medium flex items-center justify-between sm:justify-center relative">
        <span className="truncate">
          Atelier Nairobi &bull; Hazina Trade Centre, Floor M2 &bull; Bespoke Wedding Stationery & Event Details
        </span>
        <button
          onClick={onOpenAdmin}
          className="sm:absolute sm:right-4 text-[#A8987E] hover:text-[#FAF8F5] transition-colors flex items-center gap-1 text-[11px] ml-2 shrink-0"
          title={isAdmin ? 'Admin Dashboard (Logged In)' : 'Admin Login'}
        >
          <Lock className="w-3 h-3" />
          <span className="hidden md:inline">{isAdmin ? 'Admin' : 'Studio Portal'}</span>
        </button>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <div
          onClick={() => handleNavClick('home')}
          className="cursor-pointer group flex flex-col justify-center"
        >
          <span className="font-serif text-2xl sm:text-3xl font-semibold tracking-wider text-[#141414] group-hover:text-[#9E8046] transition-colors">
            CHARTIS & DONIS
          </span>
          <span className="text-[10px] sm:text-[11px] font-sans tracking-[0.25em] uppercase text-[#7A7265] -mt-1">
            Custom Wedding Stationery &bull; Nairobi
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-5 text-[11px] tracking-[0.12em] uppercase font-medium">
          {navItems.map((item) => (
            <button
              key={item.view}
              onClick={() => handleNavClick(item.view)}
              className={`relative py-1 transition-colors ${
                activeView === item.view
                  ? 'text-[#141414] font-semibold'
                  : 'text-[#5C5549] hover:text-[#141414]'
              }`}
            >
              {item.label}
              {activeView === item.view && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C5A869]" />
              )}
            </button>
          ))}
        </nav>

        {/* Right CTA & Actions */}
        <div className="hidden lg:flex items-center space-x-4">
          <button
            onClick={onOpenSearch}
            className="p-2 text-[#5C5549] hover:text-[#141414] hover:bg-[#EFECE6] rounded-full transition-all"
            title="Search portfolio..."
          >
            <Search className="w-4 h-4" />
          </button>

          <button
            onClick={onRequestQuote}
            className="inline-flex items-center space-x-2 px-5 py-2.5 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-widest font-semibold hover:bg-[#2C2C2C] active:scale-[0.98] transition-all border border-[#141414] shadow-sm"
          >
            <span>Request a Quote</span>
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center space-x-2 lg:hidden">
          <button
            onClick={onOpenSearch}
            className="p-2 text-[#5C5549] hover:text-[#141414] rounded-full"
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-[#141414] rounded-md focus:outline-none"
            aria-label="Open menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F5] border-b border-[#E8DFC9] px-6 py-6 shadow-xl animate-in slide-in-from-top duration-200">
          <nav className="flex flex-col space-y-4">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => handleNavClick(item.view)}
                className={`text-left py-2 text-base font-serif tracking-wider uppercase transition-colors ${
                  activeView === item.view
                    ? 'text-[#C5A869] font-bold border-l-2 border-[#C5A869] pl-3'
                    : 'text-[#2D2D2D] hover:text-[#141414]'
                }`}
              >
                {item.label}
              </button>
            ))}

            <div className="pt-4 border-t border-[#E8DFC9] flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestQuote();
                }}
                className="w-full text-center py-3 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-widest font-semibold"
              >
                Request a Quote
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAdmin();
                }}
                className="w-full text-center py-2.5 border border-[#C5A869] text-[#7A6335] text-xs uppercase tracking-widest font-medium flex items-center justify-center gap-2"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>{isAdmin ? 'Open Admin Dashboard' : 'Admin Portal'}</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
