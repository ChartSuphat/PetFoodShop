// src/components/product/CategoryCard.tsx
import React from 'react';
import type { Category } from '../../types';

interface CategoryCardProps {
  category: Category;
  onClick: (slug: string) => void;
}

// Define colors for each category type
const categoryColors = {
  dog: 'bg-gradient-to-r from-orange-600 to-orange-400',
  cat: 'bg-gradient-to-r from-red-500 to-orange-600', 
  rabbit: 'bg-gradient-to-r from-purple-500 to-pink-600',
  bird: 'bg-gradient-to-r from-green-600 to-green-400',
  pig: 'bg-gradient-to-r from-pink-600 to-pink-500',
  fish: 'bg-gradient-to-r from-blue-600 to-blue-500'
};

const CategoryCard: React.FC<CategoryCardProps> = ({ category, onClick }) => {
  const colorClass = categoryColors[category.icon as keyof typeof categoryColors] || 'bg-gradient-to-r from-gray-500 to-gray-600';
  
  return (
    <div 
      className="group cursor-pointer relative overflow-visible rounded-xl shadow-lg hover:shadow-2xl transition-all duration-500 ease-out hover:-translate-y-8 hover:z-50 mb-12 transform-gpu w-full max-w-xs lg:max-w-sm xl:max-w-md"
      onClick={() => onClick(category.slug)}
      style={{ aspectRatio: '4/5' }}
    >
      {/* Much Larger Image Section - Takes up most of the card */}
      <div 
        className="h-5/6 bg-cover bg-center bg-no-repeat rounded-t-xl transition-all duration-500 ease-out group-hover:h-4/5 bg-gray-200"
        style={{ 
          backgroundImage: category.image ? `url(${category.image})` : 'none'
        }}
      >
        {/* Fallback if no image */}
        {!category.image && (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            <span className="text-6xl lg:text-7xl xl:text-8xl">🐾</span>
          </div>
        )}
      </div>
      
      {/* Hover Info Overlay */}
      <div className="absolute top-0 w-full p-2 lg:p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10">
        <div className="text-white">
          <div className="flex justify-between items-center">
            <span className="text-xs font-medium bg-black bg-opacity-50 px-2 py-1 rounded">Premium</span>
            <span className="text-xs text-orange-300 bg-black bg-opacity-50 px-2 py-1 rounded">Best</span>
          </div>
        </div>
      </div>
      
      {/* Compact Text Box */}
      <div className={`${colorClass} rounded-b-xl h-1/6 group-hover:h-1/5 px-2 lg:px-4 py-2 lg:py-3 transition-all duration-500 ease-out relative z-20 flex items-center justify-center`}>
        <h3 className="font-serif text-sm lg:text-lg xl:text-xl group-hover:text-base lg:group-hover:text-xl xl:group-hover:text-2xl font-black text-white text-center leading-tight transition-all duration-500 transform group-hover:scale-110">
          {category.name}
        </h3>
      </div>
    </div>
  );
};

export default CategoryCard;