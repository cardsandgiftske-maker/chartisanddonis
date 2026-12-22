import React, { useState, useMemo } from 'react';
import { Search, X, Filter, MessageCircle, Sparkles } from 'lucide-react';
import { Category, Project, StudioSettings } from '../types';
import { getProductInquiryUrl } from '../services/whatsapp';

interface PortfolioGridProps {
  projects: Project[];
  categories: Category[];
  settings: StudioSettings;
  selectedCategoryId: string | 'all';
  onSelectCategory: (id: string | 'all') => void;
  onSelectProject: (project: Project) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const PortfolioGrid: React.FC<PortfolioGridProps> = ({
  projects,
  categories,
  settings,
  selectedCategoryId,
  onSelectCategory,
  onSelectProject,
  searchQuery,
  setSearchQuery,
}) => {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Filter projects by category, search query, published status, and optional tag
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      // Must be published
      if (!project.published) return false;

      // Category match
      if (selectedCategoryId !== 'all' && project.categoryId !== selectedCategoryId) {
        return false;
      }

      // Tag filter
      if (selectedTag && !project.tags?.map((t) => t.toLowerCase()).includes(selectedTag.toLowerCase())) {
        return false;
      }

      // Search query across name, category name, materials, finishing, theme, colors, tags, description
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const cat = categories.find((c) => c.id === project.categoryId);
        const catName = cat ? cat.name.toLowerCase() : '';
        const title = project.title.toLowerCase();
        const desc = project.description?.toLowerCase() || '';
        const materials = project.materials?.toLowerCase() || '';
        const finishing = project.finishing?.toLowerCase() || '';
        const theme = project.theme?.toLowerCase() || '';
        const colors = project.colors?.join(' ').toLowerCase() || '';
        const tags = project.tags?.join(' ').toLowerCase() || '';

        const matches =
          title.includes(q) ||
          catName.includes(q) ||
          desc.includes(q) ||
          materials.includes(q) ||
          finishing.includes(q) ||
          theme.includes(q) ||
          colors.includes(q) ||
          tags.includes(q);

        if (!matches) return false;
      }

      return true;
    });
  }, [projects, categories, selectedCategoryId, searchQuery, selectedTag]);

  // Extract popular tags
  const popularTags = useMemo(() => {
    const map = new Map<string, number>();
    projects.forEach((p) => {
      if (p.published && p.tags) {
        p.tags.forEach((t) => {
          const lower = t.toLowerCase();
          map.set(lower, (map.get(lower) || 0) + 1);
        });
      }
    });
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([tag]) => tag);
  }, [projects]);

  const getCategoryName = (categoryId: string) => {
    const cat = categories.find((c) => c.id === categoryId);
    return cat ? cat.name : 'Creation';
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      {/* Page Header */}
      <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
        <span className="text-xs uppercase tracking-[0.25em] text-[#7A6335] font-semibold block mb-2">
          Atelier Archive
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#141414] tracking-tight mb-4">
          Our Work
        </h1>
        <p className="text-sm sm:text-base text-[#554E42] font-light leading-relaxed">
          Browse our bespoke portfolio of wedding stationery, invitations, gift boxes, and event signage. Every piece is customizable to your palette and celebration.
        </p>
      </div>

      {/* Search Bar as requested in Section 7 */}
      <div className="max-w-2xl mx-auto mb-8">
        <div className="relative">
          <input
            type="text"
            id="portfolio-search-input"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search our work... (e.g. acrylic, emerald, foil, passport, box, velvet)"
            className="w-full bg-[#FAF8F5] border border-[#D9CEB8] text-[#141414] placeholder-[#8A8275] pl-12 pr-10 py-3.5 text-sm focus:outline-none focus:border-[#C5A869] focus:ring-1 focus:ring-[#C5A869] transition-all shadow-sm"
          />
          <Search className="w-5 h-5 text-[#8A8275] absolute left-4 top-1/2 -translate-y-1/2" />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8A8275] hover:text-[#141414]"
              aria-label="Clear search"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills (Section 3) */}
      <div className="mb-8">
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-3 pt-1 scrollbar-none no-scrollbar">
          <button
            onClick={() => {
              onSelectCategory('all');
              setSelectedTag(null);
            }}
            className={`px-4 py-2 text-xs uppercase tracking-widest font-medium whitespace-nowrap transition-all border ${
              selectedCategoryId === 'all'
                ? 'bg-[#141414] text-[#FAF8F5] border-[#141414] shadow-sm'
                : 'bg-[#FAF8F5] text-[#5C5549] border-[#E8DFC9] hover:border-[#141414] hover:text-[#141414]'
            }`}
          >
            All
          </button>

          {categories
            .filter((c) => c.published)
            .map((category) => (
              <button
                key={category.id}
                onClick={() => {
                  onSelectCategory(category.id);
                  setSelectedTag(null);
                }}
                className={`px-4 py-2 text-xs uppercase tracking-widest font-medium whitespace-nowrap transition-all border ${
                  selectedCategoryId === category.id
                    ? 'bg-[#141414] text-[#FAF8F5] border-[#141414] shadow-sm'
                    : 'bg-[#FAF8F5] text-[#5C5549] border-[#E8DFC9] hover:border-[#141414] hover:text-[#141414]'
                }`}
              >
                {category.name.replace('Wedding ', '')}
              </button>
            ))}
        </div>
      </div>

      {/* Suggested Tag Chips */}
      {popularTags.length > 0 && (
        <div className="flex items-center justify-center flex-wrap gap-2 mb-10 text-xs text-[#7A7265]">
          <span className="font-medium text-[#141414] mr-1 flex items-center gap-1">
            <Filter className="w-3 h-3 text-[#C5A869]" /> Popular:
          </span>
          {popularTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setSelectedTag(selectedTag === tag ? null : tag)}
              className={`px-2.5 py-1 rounded-full text-[11px] capitalize transition-all border ${
                selectedTag === tag
                  ? 'bg-[#C5A869] text-white border-[#C5A869] font-medium'
                  : 'bg-[#FAF8F5] text-[#5C5549] border-[#E8DFC9] hover:border-[#C5A869]'
              }`}
            >
              #{tag}
            </button>
          ))}
          {(selectedTag || searchQuery || selectedCategoryId !== 'all') && (
            <button
              onClick={() => {
                setSelectedTag(null);
                setSearchQuery('');
                onSelectCategory('all');
              }}
              className="text-[11px] underline text-[#9E8046] hover:text-[#141414] ml-2"
            >
              Reset Filters
            </button>
          )}
        </div>
      )}

      {/* Count Indicator */}
      <div className="flex items-center justify-between border-b border-[#E8DFC9] pb-3 mb-8 text-xs text-[#7A7265]">
        <span>
          Showing <strong className="text-[#141414]">{filteredProjects.length}</strong>{' '}
          {filteredProjects.length === 1 ? 'creation' : 'creations'}
          {selectedCategoryId !== 'all' && (
            <>
              {' '}in <strong className="text-[#141414]">{getCategoryName(selectedCategoryId)}</strong>
            </>
          )}
        </span>
        <span className="text-[11px] italic">Click any design to view details &amp; request similar</span>
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 && (
        <div className="text-center py-20 bg-[#FAF8F5] border border-dashed border-[#D9CEB8] max-w-xl mx-auto px-6">
          <Sparkles className="w-8 h-8 text-[#C5A869] mx-auto mb-3 opacity-70" />
          <h3 className="font-serif text-2xl text-[#141414] mb-2 font-medium">No creations found</h3>
          <p className="text-xs text-[#7A7265] mb-6">
            We couldn't find any projects matching your search criteria. Try a different keyword or reset your filters.
          </p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedTag(null);
              onSelectCategory('all');
            }}
            className="px-6 py-2.5 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-widest font-semibold"
          >
            Show All Projects
          </button>
        </div>
      )}

      {/* Responsive Masonry / Editorial Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => {
          const categoryName = getCategoryName(project.categoryId);
          const whatsAppUrl = getProductInquiryUrl(settings.whatsAppNumber, project.title, categoryName);

          return (
            <div
              key={project.id}
              className="group bg-[#FAF8F5] border border-[#E8DFC9] flex flex-col justify-between overflow-hidden transition-all duration-300 hover:shadow-lg hover:border-[#C5A869]/60"
            >
              {/* Product Image */}
              <div
                onClick={() => onSelectProject(project)}
                className="relative aspect-[4/3] bg-[#EFECE6] overflow-hidden cursor-pointer"
              >
                <img
                  src={project.coverImage || project.images[0]}
                  alt={project.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-4 py-2 bg-[#FAF8F5]/95 text-[#141414] text-xs uppercase tracking-widest font-semibold shadow-md">
                    Open Project &bull; Lightbox
                  </span>
                </div>

                {project.images.length > 1 && (
                  <span className="absolute bottom-3 right-3 bg-black/60 text-[#FAF8F5] text-[10px] uppercase tracking-wider px-2 py-0.5 rounded backdrop-blur-sm">
                    {project.images.length} Photos
                  </span>
                )}

                {project.featured && (
                  <span className="absolute top-3 left-3 bg-[#141414]/90 text-[#E8DFC9] text-[10px] uppercase tracking-widest px-2.5 py-0.5 font-medium">
                    Featured
                  </span>
                )}
              </div>

              {/* Product Details */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[11px] uppercase tracking-widest text-[#7A6335] font-medium block mb-1">
                    {categoryName}
                  </span>
                  <h2
                    onClick={() => onSelectProject(project)}
                    className="font-serif text-xl sm:text-2xl text-[#141414] font-medium leading-snug cursor-pointer hover:text-[#9E8046] transition-colors mb-2 line-clamp-2"
                  >
                    {project.title}
                  </h2>
                  <p className="text-xs text-[#554E42] line-clamp-2 leading-relaxed mb-4 font-light">
                    {project.description}
                  </p>
                </div>

                {/* Materials & Colors summary */}
                <div className="pt-3 border-t border-[#EFECE6] flex flex-col gap-1.5 mb-4 text-[11px] text-[#7A7265]">
                  {project.materials && (
                    <div className="truncate">
                      <span className="font-semibold text-[#141414]">Materials: </span>
                      {project.materials}
                    </div>
                  )}
                  {project.colors && project.colors.length > 0 && (
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="font-semibold text-[#141414]">Palette: </span>
                      {project.colors.map((c, i) => (
                        <span key={i} className="inline-block bg-[#EFECE6] text-[#4A453C] px-2 py-0.5 rounded text-[10px]">
                          {c}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="pt-2 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectProject(project)}
                    className="text-xs uppercase tracking-wider text-[#141414] font-semibold hover:text-[#C5A869] transition-colors"
                  >
                    View Project &rarr;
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
    </div>
  );
};
