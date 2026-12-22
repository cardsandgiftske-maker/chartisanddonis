import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Category } from '../types';

interface FeaturedCategoriesProps {
  categories: Category[];
  onSelectCategory: (categoryId: string) => void;
  onViewAllCategories: () => void;
}

export const FeaturedCategories: React.FC<FeaturedCategoriesProps> = ({
  categories,
  onSelectCategory,
  onViewAllCategories,
}) => {
  const publishedCategories = categories.filter((c) => c.published);

  return (
    <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-[#7A6335] font-semibold block mb-2">
            Curated Collections
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light text-[#141414] tracking-tight">
            Explore Our Work by Category
          </h2>
        </div>
        <button
          onClick={onViewAllCategories}
          className="mt-4 md:mt-0 inline-flex items-center gap-1.5 text-xs uppercase tracking-widest text-[#141414] hover:text-[#9E8046] font-semibold transition-colors group"
        >
          <span>View All Categories</span>
          <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
        </button>
      </div>

      {/* Grid of Categories with large photography */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
        {publishedCategories.map((category) => (
          <div
            key={category.id}
            onClick={() => onSelectCategory(category.id)}
            className="group cursor-pointer bg-[#FAF8F5] border border-[#E8DFC9]/70 overflow-hidden relative flex flex-col transition-all duration-300 hover:shadow-lg hover:border-[#C5A869]/60"
          >
            {/* Image Container with smooth zoom */}
            <div className="relative aspect-[4/5] overflow-hidden bg-[#EFECE6]">
              <img
                src={category.coverImage}
                alt={category.name}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

              {/* Title and Overlay */}
              <div className="absolute bottom-0 inset-x-0 p-5 text-white flex flex-col justify-end">
                <span className="text-[10px] uppercase tracking-widest text-[#E8DFC9] font-medium mb-1">
                  Collection
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-medium tracking-wide text-[#FAF8F5] group-hover:text-[#E8DFC9] transition-colors flex items-center justify-between">
                  <span>{category.name}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-300" />
                </h3>
              </div>
            </div>

            {/* Description beneath */}
            <div className="p-4 bg-[#FAF8F5] flex-1 flex flex-col justify-between">
              <p className="text-xs text-[#5C5549] line-clamp-2 leading-relaxed">
                {category.description}
              </p>
              <div className="mt-3 pt-3 border-t border-[#EFECE6] flex items-center justify-between text-[11px] text-[#7A6B53] font-medium tracking-wider uppercase">
                <span>Browse Samples</span>
                <span className="text-[#C5A869]">&rarr;</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
