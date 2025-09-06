// src/components/product/ProductCard.tsx
import React, { useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import type { Product } from '../../types';
import { useCart } from '../../hooks/useCart';

interface ProductCardProps {
  product: Product;
  onProductClick?: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onProductClick }) => {
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [isAdding, setIsAdding] = useState(false);
  const [imageError, setImageError] = useState(false);
  const { addToCart } = useCart();

  const handleWishlistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsWishlisted(!isWishlisted);
  };
  
  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsAdding(true);
    addToCart(product);
    setTimeout(() => setIsAdding(false), 1000);
  };

  const handleCardClick = () => {
    if (onProductClick) {
      onProductClick(product);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const calculateDiscount = (oldPrice: number, currentPrice: number): number => {
    return Math.round(((oldPrice - currentPrice) / oldPrice) * 100);
  };

  const formatPrice = (price: number): string => {
    return `฿${price.toLocaleString()}`;
  };

  const discountPercentage = product.oldPrice 
    ? calculateDiscount(product.oldPrice, product.currentPrice) 
    : 0;

  // Check if the image is an emoji or a file path
  const isEmoji = product.image.length <= 4 && !product.image.includes('/');

  return (
    <div 
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
      onClick={handleCardClick}
    >
      <div className="relative h-48 bg-gray-100 flex items-center justify-center">
        {isEmoji || imageError ? (
          // Display emoji or fallback
          <div className="text-6xl">
            {isEmoji ? product.image : '📦'}
          </div>
        ) : (
          // Display actual image
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover"
            onError={handleImageError}
            loading="lazy"
          />
        )}
        
        {product.onSale && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
            SALE {discountPercentage > 0 && `-${discountPercentage}%`}
          </div>
        )}
      </div>
      
      <div className="p-5">
        <div className="inline-block bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium mb-3">
          {product.brand}
        </div>
        <h3 className="font-semibold text-gray-800 mb-1 overflow-hidden" style={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical'
        }}>
          {product.name}
        </h3>
        <p className="text-gray-600 text-sm mb-4">Size: {product.size}</p>
        
        <div className="flex items-center space-x-3 mb-4">
          <span className="text-xl font-bold text-red-600">
            {formatPrice(product.currentPrice)}
          </span>
          {product.oldPrice && (
            <>
              <span className="text-gray-400 line-through">
                {formatPrice(product.oldPrice)}
              </span>
              {discountPercentage > 0 && (
                <span className="text-green-600 text-sm font-semibold">
                  Save {formatPrice(product.oldPrice - product.currentPrice)}
                </span>
              )}
            </>
          )}
        </div>
        
        <div className="flex space-x-3">
          <button 
            onClick={handleWishlistClick}
            className={`border-2 p-3 rounded-lg transition-all ${
              isWishlisted 
                ? 'border-red-500 text-red-500 bg-red-50' 
                : 'border-gray-300 text-gray-400 hover:border-red-500 hover:text-red-500'
            }`}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          
          <button 
            onClick={handleAddToCart}
            disabled={isAdding}
            className={`flex-1 flex items-center justify-center space-x-2 px-5 py-3 rounded-lg font-medium transition-all ${
              isAdding 
                ? 'bg-green-500 text-white transform scale-95' 
                : 'bg-red-500 text-white hover:bg-red-600 hover:transform hover:scale-105'
            }`}
          >
            <ShoppingCart className="h-5 w-5" />
            <span>{isAdding ? 'Added!' : 'Add to Cart'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;