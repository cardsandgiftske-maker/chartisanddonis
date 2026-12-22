import React, { useState, useEffect } from 'react';
import { ActiveView, Category, Project, StudioSettings } from './types';
import {
  subscribeProjects,
  subscribeCategories,
  subscribeSettings,
  subscribeAdminSession,
} from './services/storage';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { FeaturedCategories } from './components/FeaturedCategories';
import { FeaturedCreations } from './components/FeaturedCreations';
import { PortfolioGrid } from './components/PortfolioGrid';
import { CategoriesView } from './components/CategoriesView';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { QuoteModal } from './components/QuoteModal';
import { Lightbox } from './components/Lightbox';
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { SignatureCollection } from './components/SignatureCollection';
import { StorefrontHome } from './components/StorefrontHome';

export default function App() {
  // Reactive storage states
  const [projects, setProjects] = useState<Project[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<StudioSettings | null>(null);
  const [isAdmin, setIsAdmin] = useState<boolean>(false);

  // View state
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Modals state
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quotePrefilledTitle, setQuotePrefilledTitle] = useState<string | undefined>(undefined);
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [adminLoginOpen, setAdminLoginOpen] = useState(false);

  // Subscribe to storage changes
  useEffect(() => {
    const unsubProjects = subscribeProjects(setProjects);
    const unsubCategories = subscribeCategories(setCategories);
    const unsubSettings = subscribeSettings(setSettings);
    const unsubAdmin = subscribeAdminSession(setIsAdmin);

    return () => {
      unsubProjects();
      unsubCategories();
      unsubSettings();
      unsubAdmin();
    };
  }, []);

  // Handle URL hash routing
  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash.replace('#', '').toLowerCase();
      if (hash === 'work') setActiveView('work');
      else if (hash === 'categories') setActiveView('categories');
      else if (hash === 'collection' || hash === 'signature-collection') setActiveView('collection');
      else if (hash === 'about') setActiveView('about');
      else if (hash === 'contact') setActiveView('contact');
      else if (hash === 'admin') setActiveView('admin');
      else if (hash === 'home' || hash === '') setActiveView('home');
    };

    handleHash();
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  // Scroll to top on view change
  const handleViewChange = (view: ActiveView) => {
    setActiveView(view);
    window.location.hash = view === 'home' ? '' : view;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (categoryId: string | 'all') => {
    setSelectedCategoryId(categoryId);
    setActiveView('work');
    window.location.hash = 'work';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuoteModal = (projectTitle?: string) => {
    setQuotePrefilledTitle(projectTitle);
    setQuoteModalOpen(true);
  };

  const handleOpenAdmin = () => {
    if (isAdmin) {
      setActiveView('admin');
      window.location.hash = 'admin';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setAdminLoginOpen(true);
    }
  };

  if (!settings) {
    return (
      <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
        <div className="text-center font-serif text-xl tracking-widest text-[#141414] animate-pulse">
          CHARTIS &amp; DONIS
        </div>
      </div>
    );
  }

  // If in Admin view and user is authorized, show full Admin Dashboard
  if (activeView === 'admin') {
    if (!isAdmin) {
      return (
        <div className="min-h-screen bg-[#FAF8F5] flex flex-col items-center justify-center p-4">
          <div className="text-center max-w-md bg-white p-8 border border-[#E8DFC9] shadow-lg">
            <h2 className="font-serif text-2xl mb-2 text-[#141414]">Studio Atelier Access</h2>
            <p className="text-xs text-[#7A7265] mb-6">
              Please authenticate with the studio passcode to access catalog management.
            </p>
            <button
              onClick={() => setAdminLoginOpen(true)}
              className="w-full py-3 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-widest font-semibold"
            >
              Sign In to Admin
            </button>
            <button
              onClick={() => handleViewChange('home')}
              className="mt-4 text-xs text-[#7A7265] underline"
            >
              &larr; Return to Public Website
            </button>
          </div>
          <AdminLoginModal
            isOpen={adminLoginOpen}
            onClose={() => setAdminLoginOpen(false)}
            onSuccess={() => {
              setAdminLoginOpen(false);
              setActiveView('admin');
            }}
          />
        </div>
      );
    }

    return (
      <AdminDashboard
        projects={projects}
        categories={categories}
        settings={settings}
        onPreviewProject={(p) => setSelectedProject(p)}
        onCloseAdmin={() => handleViewChange('home')}
      />
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#141414] flex flex-col selection:bg-[#E8DFC9] selection:text-[#141414]">
      {/* Editorial Navigation Header */}
      <Header
        activeView={activeView}
        setActiveView={handleViewChange}
        categories={categories}
        settings={settings}
        onSelectCategory={handleSelectCategory}
        onRequestQuote={() => handleOpenQuoteModal()}
        onOpenAdmin={handleOpenAdmin}
        isAdmin={isAdmin}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* HOMEPAGE VIEW */}
        {activeView === 'home' && (
          <>
            <StorefrontHome
              projects={projects}
              categories={categories}
              settings={settings}
              onSelectCategory={handleSelectCategory}
              onSelectProject={(p) => setSelectedProject(p)}
              onOpenCollection={() => handleViewChange('collection')}
              onRequestQuote={() => handleOpenQuoteModal()}
            />
            <AboutSection settings={settings} onRequestQuote={() => handleOpenQuoteModal()} />
            <ContactSection settings={settings} onRequestQuote={() => handleOpenQuoteModal()} />
          </>
        )}

        {/* WORK / OUR WORK PORTFOLIO GALLERY */}
        {activeView === 'work' && (
          <PortfolioGrid
            projects={projects}
            categories={categories}
            settings={settings}
            selectedCategoryId={selectedCategoryId}
            onSelectCategory={setSelectedCategoryId}
            onSelectProject={(p) => setSelectedProject(p)}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
          />
        )}

        {/* SIGNATURE WEDDING COLLECTION */}
        {activeView === 'collection' && (
          <SignatureCollection settings={settings} onRequestQuote={handleOpenQuoteModal} />
        )}

        {/* CATEGORIES DIRECTORY VIEW */}
        {activeView === 'categories' && (
          <CategoriesView
            categories={categories}
            projects={projects}
            onSelectCategory={handleSelectCategory}
          />
        )}

        {/* ABOUT VIEW */}
        {activeView === 'about' && (
          <div className="pt-6">
            <AboutSection
              settings={settings}
              onRequestQuote={() => handleOpenQuoteModal()}
            />
            <ContactSection
              settings={settings}
              onRequestQuote={() => handleOpenQuoteModal()}
            />
          </div>
        )}

        {/* CONTACT VIEW */}
        {activeView === 'contact' && (
          <div className="pt-6">
            <ContactSection
              settings={settings}
              onRequestQuote={() => handleOpenQuoteModal()}
            />
          </div>
        )}
      </main>

      {/* Luxury Footer */}
      <Footer
        categories={categories}
        settings={settings}
        setActiveView={handleViewChange}
        onSelectCategory={handleSelectCategory}
        onRequestQuote={() => handleOpenQuoteModal()}
        onOpenAdmin={handleOpenAdmin}
        isAdmin={isAdmin}
      />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp settings={settings} />

      {/* Project Lightbox / Detail View */}
      <ProjectDetailModal
        project={selectedProject}
        categories={categories}
        settings={settings}
        onClose={() => setSelectedProject(null)}
        onRequestQuote={(title) => handleOpenQuoteModal(title)}
        onOpenLightbox={(img) => setLightboxImage(img)}
      />

      {/* Interactive Quotation Sheet & WhatsApp Dispatcher */}
      <QuoteModal
        isOpen={quoteModalOpen}
        onClose={() => {
          setQuoteModalOpen(false);
          setQuotePrefilledTitle(undefined);
        }}
        categories={categories}
        settings={settings}
        prefilledProjectTitle={quotePrefilledTitle}
      />

      {/* Full-Screen High-Resolution Image Lightbox */}
      <Lightbox
        imageUrl={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />

      {/* Admin Passcode Modal */}
      <AdminLoginModal
        isOpen={adminLoginOpen}
        onClose={() => setAdminLoginOpen(false)}
        onSuccess={() => {
          setAdminLoginOpen(false);
          setActiveView('admin');
          window.location.hash = 'admin';
        }}
      />
    </div>
  );
}
