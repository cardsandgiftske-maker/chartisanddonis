import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Share2, Sparkles, Check, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';
import { Category, Project, StudioSettings } from '../types';
import { getProductInquiryUrl } from '../services/whatsapp';

interface ProjectDetailModalProps {
  project: Project | null;
  categories: Category[];
  settings: StudioSettings;
  onClose: () => void;
  onRequestQuote: (projectTitle?: string) => void;
  onOpenLightbox: (imageUrl: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  categories,
  settings,
  onClose,
  onRequestQuote,
  onOpenLightbox,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveImageIndex(0);
  }, [project]);

  // Handle ESC key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!project) return null;

  const category = categories.find((c) => c.id === project.categoryId);
  const categoryName = category ? category.name : 'Wedding Stationery';
  const whatsAppUrl = getProductInquiryUrl(settings.whatsAppNumber, project.title, categoryName);
  const currentImage = project.images[activeImageIndex] || project.coverImage;

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/work/${project.slug}`;
    const shareData = {
      title: `${project.title}
                {(project.price || project.dimensions || project.minimumOrder) && (
                  <div className="mt-4 p-4 bg-[#F5F2EB] border border-[#E8DFC9] space-y-1">
                    {project.price && <p className="text-lg font-semibold text-[#641F32]">From KSh {project.price.toLocaleString()} <span className="text-xs font-normal">{project.priceUnit || ''}</span></p>}
                    {project.dimensions && <p className="text-xs text-[#5C5549]">Size: {project.dimensions}</p>}
                    {project.minimumOrder && <p className="text-xs text-[#5C5549]">Minimum order: {project.minimumOrder}</p>}
                  </div>
                )} | Chartis & Donis`,
      text: `Take a look at this custom ${project.title} created by Chartis & Donis, Nairobi.`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // Fallback to clipboard
        await copyToClipboard(shareUrl);
      }
    } else {
      await copyToClipboard(shareUrl);
    }
  };

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-in fade-in duration-200">
      {/* Modal Card */}
      <div className="bg-[#FAF8F5] w-full max-w-5xl rounded-none border border-[#E8DFC9] shadow-2xl relative my-auto overflow-hidden flex flex-col max-h-[92vh]">
        {/* Top bar with Category and Close */}
        <div className="px-6 py-4 border-b border-[#E8DFC9] flex items-center justify-between bg-[#FAF8F5] sticky top-0 z-10">
          <div className="flex items-center gap-3">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#7A6335] font-semibold">
              {categoryName}
            </span>
            <span className="text-[#D9CEB8]">&bull;</span>
            <span className="text-xs text-[#7A7265] hidden sm:inline">
              Portfolio Item #{project.slug}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-[#5C5549] hover:text-[#141414] hover:bg-[#EFECE6] transition-colors"
              title="Share project"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
              <span>{copied ? 'Link Copied' : 'Share'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 text-[#5C5549] hover:text-[#141414] hover:bg-[#EFECE6] transition-colors"
              aria-label="Close details"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Multi-Image Photography Gallery */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {/* Main Stage Image */}
            <div className="relative aspect-[4/3] bg-[#EAE6DD] border border-[#E8DFC9] overflow-hidden group">
              <img
                src={currentImage}
                alt={project.title}
                loading="eager"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 cursor-zoom-in"
                onClick={() => onOpenLightbox(currentImage)}
              />

              <button
                onClick={() => onOpenLightbox(currentImage)}
                className="absolute bottom-3 right-3 p-2 bg-black/60 text-white hover:bg-black/80 transition-colors backdrop-blur-sm"
                title="View Full Resolution"
              >
                <ZoomIn className="w-4 h-4" />
              </button>

              {/* Prev / Next arrows if multiple images */}
              {project.images.length > 1 && (
                <>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === 0 ? project.images.length - 1 : prev - 1
                      )
                    }
                    className="absolute left-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white hover:bg-black/80 rounded-full transition-opacity opacity-0 group-hover:opacity-100"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() =>
                      setActiveImageIndex((prev) =>
                        prev === project.images.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-2 bg-black/50 text-white hover:bg-black/80 rounded-full transition-opacity opacity-0 group-hover:opacity-100"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Thumbnail Strip */}
            {project.images.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2 pt-1 scrollbar-thin">
                {project.images.map((imgUrl, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImageIndex(index)}
                    className={`relative w-20 h-16 shrink-0 border-2 overflow-hidden transition-all ${
                      activeImageIndex === index
                        ? 'border-[#C5A869] shadow-md scale-105'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`Thumbnail ${index + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <p className="text-[11px] text-[#8A8275] italic text-center">
              All pieces are handmade in our Nairobi atelier. High-resolution photography of original client commissions.
            </p>
          </div>

          {/* Right Column: Project Information & Specifications */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#7A6335] font-semibold block mb-2">
                {categoryName}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#141414] font-medium leading-tight mb-4">
                {project.title}
              </h2>

              <p className="text-sm text-[#554E42] font-light leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Specifications Box */}
              <div className="bg-[#F5F2EB]/80 border border-[#E8DFC9] p-5 space-y-3.5 mb-8">
                {project.materials && (
                  <div>
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#141414] block">
                      Materials
                    </span>
                    <p className="text-xs text-[#5C5549] mt-0.5">{project.materials}</p>
                  </div>
                )}

                {project.finishing && (
                  <div className="pt-2 border-t border-[#E8DFC9]/60">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#141414] block">
                      Printing &amp; Finishing
                    </span>
                    <p className="text-xs text-[#5C5549] mt-0.5">{project.finishing}</p>
                  </div>
                )}

                {project.colors && project.colors.length > 0 && (
                  <div className="pt-2 border-t border-[#E8DFC9]/60">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#141414] block mb-1">
                      Palette &amp; Theme
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {project.colors.map((c, i) => (
                        <span
                          key={i}
                          className="px-2.5 py-0.5 bg-[#FAF8F5] border border-[#D9CEB8] text-[#141414] text-[11px]"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {project.customizationOptions && (
                  <div className="pt-2 border-t border-[#E8DFC9]/60">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#141414] block">
                      Customization Options
                    </span>
                    <p className="text-xs text-[#5C5549] mt-0.5">{project.customizationOptions}</p>
                  </div>
                )}

                {project.tags && project.tags.length > 0 && (
                  <div className="pt-2 border-t border-[#E8DFC9]/60 flex flex-wrap gap-1">
                    {project.tags.map((t, idx) => (
                      <span key={idx} className="text-[10px] text-[#7A6B53]">
                        #{t}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* CTAs Section as Mandated */}
            <div className="space-y-3 pt-4 border-t border-[#E8DFC9]">
              {/* PRIMARY BUTTON: "I WANT SOMETHING LIKE THIS" */}
              <a
                href={whatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 py-4 px-6 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-bold hover:bg-[#2C2C2C] active:scale-[0.99] transition-all shadow-md group"
              >
                <MessageCircle className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" />
                <span>I WANT SOMETHING LIKE THIS</span>
              </a>

              {/* SECONDARY BUTTON: "Request a Quote" */}
              <button
                onClick={() => {
                  onClose();
                  onRequestQuote(project.title);
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-6 bg-transparent text-[#141414] border border-[#7A6B53] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#EFECE6] transition-all"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C5A869]" />
                <span>Request a Quote</span>
              </button>

              <p className="text-[11px] text-[#8A8275] text-center">
                Prices vary based on quantities, paper stocks, and foil finishes. We provide customized quotation sheets via WhatsApp within 24 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
