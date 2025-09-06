// src/components/home/CategoriesSection.tsx
import React from 'react';
import CategoryCard from '../product/CategoryCard';
import { categories } from '../../data/categories';

interface CategoriesSectionProps {
  onCategoryClick: (slug: string) => void;
}

const CategoriesSection: React.FC<CategoriesSectionProps> = ({ onCategoryClick }) => {
  return (
    <section className="py-16 px-5 max-w-10xl mx-auto" id="categories">
      <h2 className="text-center text-4xl font-bolder text-gray-1000 mb-4">
        Top <span className="text-orange-500">Categories</span>
      </h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-16">
        {categories.map(category => (
          <CategoryCard
            key={category.id}
            category={category}
            onClick={onCategoryClick}
          />
        ))}
      </div>
    </section>
  );
};

export default CategoriesSection;