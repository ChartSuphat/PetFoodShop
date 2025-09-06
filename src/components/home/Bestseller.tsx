// src/components/home/Bestseller.tsx
import React, { useState } from 'react';
import { ShoppingCart, Heart } from 'lucide-react';
import { useCart } from '../../hooks/useCart';
import type { Product } from '../../types';

interface BestsellerProps {
  products: Product[];
  onProductClick: (product: Product) => void;
}

const Bestseller: React.FC<BestsellerProps> = ({ products, onProductClick }) => {
  const { addToCart } = useCart();
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const handleAddToCart = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleFavoriteToggle = (e: React.MouseEvent, productId: string) => {
    e.stopPropagation();
    setFavorites(prev => {
      const newSet = new Set(prev);
      if (newSet.has(productId)) {
        newSet.delete(productId);
      } else {
        newSet.add(productId);
      }
      return newSet;
    });
  };

  // Get category color based on product category
  const getCategoryColor = (category: string) => {
    const colors = {
      dog: 'bg-orange-500',
      cat: 'bg-purple-500',
      rabbit: 'bg-green-500',
      bird: 'bg-blue-500',
      pig: 'bg-pink-500',
      fish: 'bg-cyan-500'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-500';
  };

  // Calculate discount percentage
  const getDiscountPercentage = (currentPrice: number, oldPrice?: number) => {
    if (!oldPrice || oldPrice <= currentPrice) return null;
    return Math.round(((oldPrice - currentPrice) / oldPrice) * 100);
  };

  // Calculate savings amount
  const getSavingsAmount = (currentPrice: number, oldPrice?: number) => {
    if (!oldPrice || oldPrice <= currentPrice) return null;
    return oldPrice - currentPrice;
  };

  // Simply pick the first 8 products as bestsellers (or random selection)
  const getBestsellerProducts = (): Product[] => {
    const shuffled = [...products].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 8);
  };

  const bestsellerProducts = getBestsellerProducts();

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">
          <span className="text-gray-900">Best </span>
          <span className="text-orange-500">Sellers</span>
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Discover our most popular products loved by customers worldwide
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {bestsellerProducts.map((product, index) => {
          const discountPercentage = getDiscountPercentage(product.currentPrice, product.oldPrice);
          const savings = getSavingsAmount(product.currentPrice, product.oldPrice);
          
          return (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group relative overflow-hidden"
              onClick={() => onProductClick(product)}
            >
              {/* Sale Badge */}
              {discountPercentage && (
                <div className="absolute top-4 left-4 z-10">
                  <div className="bg-red-500 text-white text-sm font-bold px-3 py-1 rounded-full">
                    SALE -{discountPercentage}%
                  </div>
                </div>
              )}

              {/* Category Badge */}
              <div className="absolute top-4 right-4 z-10">
                <div className={`${getCategoryColor(product.category)} text-white text-xs font-semibold px-3 py-1 rounded-full capitalize`}>
                  {product.category} Food
                </div>
              </div>

              {/* Product Image */}
              <div className="aspect-square overflow-hidden bg-gray-50 p-6">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = `https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=400&h=400&fit=crop`;
                  }}
                />
              </div>

              {/* Product Info */}
              <div className="p-6 flex flex-col flex-1">
                {/* Brand */}
                <h4 className="text-lg font-bold text-gray-900 mb-1">
                  {product.brand}
                </h4>
                
                {/* Product Name */}
                <h3 className="text-gray-700 font-medium mb-2 line-clamp-2">
                  {product.name}
                </h3>
                
                {/* Size */}
                <p className="text-sm text-gray-500 mb-4">
                  Size: {product.size}
                </p>

                {/* Price Section */}
                <div className="mb-6 flex-1">
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-2xl font-bold text-red-500">
                      ฿{product.currentPrice.toFixed(2)}
                    </span>
                    {product.oldPrice && product.oldPrice > product.currentPrice && (
                      <span className="text-lg text-gray-400 line-through">
                        ฿{product.oldPrice.toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Action Buttons - Now at the bottom */}
                <div className="flex gap-2 mt-auto">
                  {/* Add to Cart Button - Takes most of the width */}
                  <button
                    onClick={(e) => handleAddToCart(e, product)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                  
                  {/* Favorite Button - Small square on the right */}
                  <button
                    onClick={(e) => handleFavoriteToggle(e, product.id)}
                    className={`w-12 h-12 rounded-lg border-2 transition-colors duration-200 flex items-center justify-center ${
                      favorites.has(product.id)
                        ? 'border-red-500 bg-red-50 text-red-500'
                        : 'border-gray-300 hover:border-red-500 hover:text-red-500'
                    }`}
                  >
                    <Heart 
                      className={`w-4 h-4 ${favorites.has(product.id) ? 'fill-current' : ''}`} 
                    />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {bestsellerProducts.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <ShoppingCart className="w-16 h-16 mx-auto" />
          </div>
          <p className="text-gray-500 text-lg">No bestseller products available at the moment.</p>
          <p className="text-gray-400 text-sm mt-2">Check back soon for amazing deals!</p>
        </div>
      )}
    </section>
  );
};

export default Bestseller;