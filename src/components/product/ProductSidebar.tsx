// src/components/product/ProductSidebar.tsx
import React from 'react';

interface ProductSidebarProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}

const ProductSidebar: React.FC<ProductSidebarProps> = ({
  selectedCategory,
  onCategoryChange
}) => {
  const categories = [
    { id: 'all', name: 'All Products', count: 24 },
    { id: 'dog', name: 'Dog', count: 4 },
    { id: 'cat', name: 'Cat', count: 4 },
    { id: 'rabbit', name: 'Rabbit', count: 4 },
    { id: 'bird', name: 'Bird', count: 4 },
    { id: 'pig', name: 'Pig', count: 4 },
    { id: 'fish', name: 'Fish', count: 4 }
  ];

  return (
    <div className="w-64 bg-gray-100 rounded-lg p-6 h-fit">
      <h3 className="text-lg font-bold text-gray-800 mb-4">Product Categories</h3>
      <div className="space-y-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            className={`w-full text-left p-3 rounded-lg transition-colors ${
              selectedCategory === category.id
                ? 'bg-gray-300 text-gray-900 font-medium'
                : 'text-gray-700 hover:bg-gray-200'
            }`}
          >
            <div className="flex justify-between items-center">
              <span>{category.name}</span>
              <span className="text-sm text-gray-500">({category.count})</span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ProductSidebar;