// src/components/home/ElegantCategoriesSection.tsx
import React from 'react';
import CategoryCard from '../product/CategoryCard';
import { categories } from '../../data/categories';

interface ElegantCategoriesSectionProps {
  onCategoryClick: (slug: string) => void;
}

const ElegantCategoriesSection: React.FC<ElegantCategoriesSectionProps> = ({ onCategoryClick }) => {
  return (
    <section className="w-full py-12 px-4 bg-gray-50">
      {/* Title Section */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">
          Top <span className="text-orange-500">Categories</span>
        </h2>
        
      </div>

      {/* Cards Container - Wider Cards with Smaller Gaps */}
      <div className="w-full px-2">
        <div className="flex justify-between items-start w-full gap-2">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onClick={onCategoryClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ElegantCategoriesSection;