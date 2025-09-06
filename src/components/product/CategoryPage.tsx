// src/components/product/CategoryPage.tsx
import React, { useState, useMemo } from 'react';
import { ArrowLeft, Home, Filter, Grid, List } from 'lucide-react';
import ProductCard from './ProductCard';
import type { Product } from '../../types';

// Simple Sidebar Component - integrated directly
const ProductSidebar: React.FC<{
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
}> = ({ selectedCategory, onCategoryChange }) => {
  const categories = [
    { id: 'all', name: 'All Products', count: 0 },
    { id: 'dog', name: 'Dog Food', count: 4 },
    { id: 'cat', name: 'Cat Food', count: 4 },
    { id: 'rabbit', name: 'Rabbit Food', count: 4 },
    { id: 'bird', name: 'Bird Food', count: 4 },
    { id: 'pig', name: 'Pig Food', count: 4 },
    { id: 'fish', name: 'Fish Food', count: 4 }
  ];

  return (
    <div className="w-80 bg-white rounded-lg shadow-sm p-6 h-fit sticky top-8 border border-gray-200">
      <h3 className="text-lg font-bold text-gray-800 mb-6">Product categories</h3>
      <div className="space-y-1">
        {categories.map((category) => (
          <div key={category.id} className="flex items-center justify-between">
            <label className="flex items-center cursor-pointer group w-full py-2">
              <input
                type="checkbox"
                checked={selectedCategory === category.id}
                onChange={() => onCategoryChange(category.id)}
                className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500 mr-3"
              />
              <span className="text-gray-700 group-hover:text-orange-500 transition-colors flex-1">
                {category.name}
              </span>
              <span className="text-gray-400 text-sm">({category.count})</span>
            </label>
          </div>
        ))}
      </div>
      
      <button className="text-orange-500 hover:text-orange-600 text-sm font-medium mt-4 transition-colors">
        Show more
      </button>

      {/* Product tags section */}
      <div className="mt-8">
        <h3 className="text-lg font-bold text-gray-800 mb-6">Product tags</h3>
        <div className="space-y-1">
          {[
            { name: 'Premium', count: 12 },
            { name: 'Organic', count: 8 },
            { name: 'Grain Free', count: 6 },
            { name: 'Natural', count: 15 },
            { name: 'Adult', count: 10 },
            { name: 'Puppy', count: 4 },
            { name: 'Senior', count: 3 }
          ].map((tag, index) => (
            <div key={tag.name} className="flex items-center justify-between">
              <label className="flex items-center cursor-pointer group w-full py-2">
                <input
                  type="checkbox"
                  className="w-4 h-4 text-orange-500 border-gray-300 rounded focus:ring-orange-500 mr-3"
                />
                <span className="text-gray-700 group-hover:text-orange-500 transition-colors flex-1">
                  {tag.name}
                </span>
                <span className="text-gray-400 text-sm">({tag.count})</span>
              </label>
            </div>
          ))}
        </div>
        
        <button className="text-orange-500 hover:text-orange-600 text-sm font-medium mt-4 transition-colors">
          Show more
        </button>
      </div>
    </div>
  );
};

interface CategoryPageProps {
  categoryName: string;
  products: Product[];
  onBackClick: () => void;
  onProductClick?: (product: Product) => void;
}

type SortOption = 'name' | 'price-low' | 'price-high' | 'newest';
type ViewMode = 'grid' | 'list';

const CategoryPage: React.FC<CategoryPageProps> = ({ 
  categoryName, 
  products, 
  onBackClick,
  onProductClick 
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('name');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [showOnSaleOnly, setShowOnSaleOnly] = useState(false);
  const [showSidebar, setShowSidebar] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const categoryWords = categoryName.split(' ');
  
  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products;
    
    // Filter by selected category from sidebar
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Filter by sale status
    if (showOnSaleOnly) {
      filtered = filtered.filter(product => product.onSale);
    }
    
    // Sort products
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name);
        case 'price-low':
          return a.currentPrice - b.currentPrice;
        case 'price-high':
          return b.currentPrice - a.currentPrice;
        case 'newest':
          return b.id.localeCompare(a.id);
        default:
          return 0;
      }
    });
    
    return sorted;
  }, [products, sortBy, showOnSaleOnly, selectedCategory]);

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-5">
      <div className="max-w-7xl mx-auto">
        {/* Back Button */}
        <button 
          onClick={onBackClick}
          className="flex items-center space-x-2 bg-gray-600 text-white px-5 py-3 rounded-lg hover:bg-gray-700 transition-colors mb-8"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Back to Homepage</span>
        </button>
        
        {/* Breadcrumb */}
        <div className="flex items-center space-x-2 text-sm text-gray-600 mb-8">
          <Home 
            className="h-4 w-4 cursor-pointer hover:text-orange-500 transition-colors" 
            onClick={onBackClick}
          />
          <span>/</span>
          <span className="text-orange-500">{categoryName}</span>
        </div>
        
        {/* Page Title */}
        <h1 className="text-center text-4xl font-bold text-gray-800 mb-8">
          {categoryWords[0]} <span className="text-orange-500">{categoryWords[1] || 'Food'}</span>
        </h1>
        
        <div className="flex gap-8">
          {/* Sidebar */}
          {showSidebar && (
            <div className="hidden lg:block">
              <ProductSidebar
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />
            </div>
          )}

          {/* Main Content */}
          <div className="flex-1">
            {/* Filters and Controls */}
            <div className="flex flex-wrap items-center justify-between mb-8 gap-4">
              <div className="flex items-center space-x-4">
                {/* Filter Toggle for Mobile */}
                <button
                  onClick={() => setShowSidebar(!showSidebar)}
                  className="lg:hidden p-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  <Filter className="w-5 h-5" />
                </button>

                <div className="flex items-center space-x-2">
                  <Filter className="h-5 w-5 text-gray-600" />
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white"
                  >
                    <option value="name">Sort by Name</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="newest">Newest First</option>
                  </select>
                </div>
                
                <label className="flex items-center space-x-2 text-sm">
                  <input 
                    type="checkbox" 
                    checked={showOnSaleOnly}
                    onChange={(e) => setShowOnSaleOnly(e.target.checked)}
                    className="rounded"
                  />
                  <span>On Sale Only</span>
                </label>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">
                  {filteredAndSortedProducts.length} products found
                </span>
                <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                  <button 
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-orange-500 text-white' : 'bg-white text-gray-600'}`}
                  >
                    <Grid className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => setViewMode('list')}
                    className={`p-2 ${viewMode === 'list' ? 'bg-orange-500 text-white' : 'bg-white text-gray-600'}`}
                  >
                    <List className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
            
            {/* Products Grid */}
            {filteredAndSortedProducts.length > 0 ? (
              <div className={`grid gap-8 ${
                viewMode === 'grid' 
                  ? 'sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3' 
                  : 'grid-cols-1 md:grid-cols-2'
              }`}>
                {filteredAndSortedProducts.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    onProductClick={onProductClick}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-white rounded-lg">
                <div className="text-6xl mb-4">🐾</div>
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No products found</h3>
                <p className="text-gray-500 mb-6">
                  {showOnSaleOnly
                    ? 'No products match your current filters.' 
                    : 'No products found in this category.'}
                </p>
                <button 
                  onClick={() => {
                    setShowOnSaleOnly(false);
                    setSelectedCategory('all');
                  }}
                  className="px-6 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {/* Pagination */}
            {filteredAndSortedProducts.length > 12 && (
              <div className="flex justify-center mt-12">
                <div className="flex items-center gap-2">
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Previous
                  </button>
                  <button className="px-4 py-2 bg-orange-500 text-white rounded-lg">1</button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    2
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    3
                  </button>
                  <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Mobile Sidebar Overlay */}
        {showSidebar && (
          <div className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50">
            <div className="absolute right-0 top-0 h-full w-80 bg-white overflow-y-auto">
              <div className="p-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">Categories</h3>
                  <button
                    onClick={() => setShowSidebar(false)}
                    className="p-2 hover:bg-gray-100 rounded-lg text-xl"
                  >
                    ×
                  </button>
                </div>
              </div>
              <div className="p-4">
                <ProductSidebar
                  selectedCategory={selectedCategory}
                  onCategoryChange={(category) => {
                    setSelectedCategory(category);
                    setShowSidebar(false); // Close sidebar on mobile after selection
                  }}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CategoryPage;