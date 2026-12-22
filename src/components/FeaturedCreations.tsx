import React from 'react';
import { ArrowRight, MessageCircle, Eye } from 'lucide-react';
import { Category, Project, StudioSettings } from '../types';
import { getProductInquiryUrl } from '../services/whatsapp';

interface FeaturedCreationsProps {
  projects: Project[];
  categories: Category[];
  settings: StudioSettings;
  onSelectProject: (project: Project) => void;
  onViewAllWork: () => void;
}

export const FeaturedCreations: React.FC<FeaturedCreationsProps> = ({
  projects,
  categories,
  settings,
  onSelectProject,
  onViewAllWork,
}) => {
  // Dynamic: only projects marked as featured and published
  const featuredProjects = projects.filter((p) => p.featured && p.published).slice(0, 8);

  const getCategoryName = (categoryId: string) => {
    const cat = categories.find((c) => c.id === categoryId);
    return cat ? cat.name : 'Custom Event Detail';
  };

  if (featuredProjects.length === 0) {
    return null;
  }

  return (
    <section className="py-16 sm:py-24 bg-[#F5F2EB]/60 border-t border-b border-[#E8DFC9]/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#7A6335] font-semibold block mb-2">
            Selected Atelier Portfolio
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#141414] tracking-tight mb-4">
            Featured Creations
          </h2>
          <p className="text-sm sm:text-base text-[#554E42] font-light">
            A glimpse into recent bespoke wedding stationery, keepsake boxes, and custom event installations crafted for our clients.
          </p>
        </div>

        {/* Dynamic Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project) => {
            const categoryName = getCategoryName(project.categoryId);
            const whatsAppUrl = getProductInquiryUrl(settings.whatsAppNumber, project.title, categoryName);

            return (
              <div
                key={project.id}
                className="group bg-[#FAF8F5] border border-[#E8DFC9] flex flex-col justify-between overflow-hidden transition-all duration-300 hover:shadow-xl hover:border-[#C5A869]/70"
              >
                {/* Project Image */}
                <div
                  onClick={() => onSelectProject(project)}
                  className="relative aspect-[4/3] overflow-hidden bg-[#EAE6DD] cursor-pointer"
                >
                  <img
                    src={project.coverImage || project.images[0]}
                    alt={project.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#FAF8F5]/90 text-[#141414] text-xs uppercase tracking-widest font-semibold backdrop-blur-sm shadow-md">
                      <Eye className="w-3.5 h-3.5 text-[#C5A869]" />
                      <span>View Details</span>
                    </span>
                  </div>

                  {project.images.length > 1 && (
                    <span className="absolute bottom-3 right-3 bg-black/60 text-[#FAF8F5] text-[10px] uppercase tracking-wider px-2 py-0.5 rounded backdrop-blur-sm">
                      {project.images.length} Photos
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] uppercase tracking-widest text-[#7A6335] font-medium block mb-1">
                      {categoryName}
                    </span>
                    <h3
                      onClick={() => onSelectProject(project)}
                      className="font-serif text-xl sm:text-2xl text-[#141414] font-medium leading-snug cursor-pointer hover:text-[#9E8046] transition-colors mb-2 line-clamp-2"
                    >
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#554E42] line-clamp-2 leading-relaxed mb-4 font-light">
                      {project.description}
                    </p>
                  </div>

                  {/* Materials or Finishing tag */}
                  {project.materials && (
                    <div className="mb-4 pt-3 border-t border-[#EFECE6] text-[11px] text-[#7A7265] italic truncate">
                      <span className="font-sans not-italic font-semibold text-[#141414]">Materials: </span>
                      {project.materials}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="pt-2 flex items-center justify-between gap-2">
                    <button
                      onClick={() => onSelectProject(project)}
                      className="text-xs uppercase tracking-wider text-[#141414] font-semibold hover:text-[#C5A869] transition-colors"
                    >
                      Explore Project &rarr;
                    </button>

                    <a
                      href={whatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#141414] text-[#FAF8F5] text-[11px] uppercase tracking-wider font-medium hover:bg-[#2C2C2C] transition-colors shrink-0"
                      title="Enquire on WhatsApp"
                    >
                      <MessageCircle className="w-3 h-3 text-[#25D366]" />
                      <span>Enquire</span>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="mt-14 text-center">
          <button
            onClick={onViewAllWork}
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#2B2B2B] transition-all shadow-md group"
          >
            <span>View Full Portfolio Catalogue</span>
            <ArrowRight className="w-4 h-4 text-[#C5A869] group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
};
