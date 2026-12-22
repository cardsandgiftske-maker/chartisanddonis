import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Category, Project } from '../types';

interface CategoriesViewProps {
  categories: Category[];
  projects: Project[];
  onSelectCategory: (categoryId: string) => void;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  categories,
  projects,
  onSelectCategory,
}) => {
  const publishedCategories = categories.filter((c) => c.published);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 bg-[#EFE8D8] text-[#7A6335] text-[10px] uppercase tracking-widest font-semibold mb-3">
          <Sparkles className="w-3 h-3 text-[#C5A869]" />
          <span>Atelier Directory</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-light text-[#141414] tracking-tight mb-4">
          Portfolio Categories
        </h1>
        <p className="text-sm sm:text-base text-[#554E42] font-light leading-relaxed">
          From luxury acrylic and laser-cut invitations to bridal proposal boxes, handcrafted signage, and personalized guest keepsakes — discover our specialized disciplines.
        </p>
      </div>

      {/* Category List Showcase */}
      <div className="space-y-12 sm:space-y-16">
        {publishedCategories.map((category, index) => {
          const categoryProjects = projects.filter(
            (p) => p.categoryId === category.id && p.published
          );
          const isEven = index % 2 === 0;

          return (
            <div
              key={category.id}
              className={`bg-[#FAF8F5] border border-[#E8DFC9] p-6 sm:p-10 flex flex-col ${
                isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
              } gap-8 items-center transition-all duration-300 hover:border-[#C5A869]/80`}
            >
              {/* Image Block */}
              <div
                onClick={() => onSelectCategory(category.id)}
                className="w-full lg:w-1/2 aspect-[16/10] bg-[#EFECE6] overflow-hidden cursor-pointer relative group"
              >
                <img
                  src={category.coverImage}
                  alt={category.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="px-5 py-2.5 bg-[#FAF8F5] text-[#141414] text-xs uppercase tracking-widest font-semibold shadow-lg">
                    Browse {categoryProjects.length} Creations
                  </span>
                </div>
              </div>

              {/* Text Block */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center space-y-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#7A6335] font-semibold">
                    Category 0{index + 1}
                  </span>
                  <span className="text-[#D9CEB8]">&bull;</span>
                  <span className="text-xs text-[#7A7265]">
                    {categoryProjects.length} {categoryProjects.length === 1 ? 'Design' : 'Designs'}
                  </span>
                </div>

                <h2
                  onClick={() => onSelectCategory(category.id)}
                  className="font-serif text-3xl sm:text-4xl text-[#141414] font-medium cursor-pointer hover:text-[#9E8046] transition-colors"
                >
                  {category.name}
                </h2>

                <p className="text-sm text-[#554E42] font-light leading-relaxed">
                  {category.description}
                </p>

                {/* Samples preview mini thumbnails */}
                {categoryProjects.length > 0 && (
                  <div className="pt-2">
                    <span className="text-[11px] uppercase tracking-wider font-semibold text-[#141414] block mb-2">
                      Recent Projects in this Category:
                    </span>
                    <div className="flex items-center gap-2 flex-wrap">
                      {categoryProjects.slice(0, 3).map((p) => (
                        <span
                          key={p.id}
                          className="px-2.5 py-1 bg-[#F5F2EB] text-[#4A453C] text-xs border border-[#E8DFC9]"
                        >
                          {p.title}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="pt-4">
                  <button
                    onClick={() => onSelectCategory(category.id)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#141414] text-[#FAF8F5] text-xs uppercase tracking-widest font-semibold hover:bg-[#2C2C2C] transition-colors group"
                  >
                    <span>View {category.name} Portfolio</span>
                    <ArrowRight className="w-4 h-4 text-[#C5A869] group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
