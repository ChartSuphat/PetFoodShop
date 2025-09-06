import React, { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { ShoppingCart, Heart, Star, Flame } from 'lucide-react';

// Import your actual products data and cart hook
import { products } from '../../data/products';
import type { Product } from '../../types';
import { useCart } from '../../hooks/useCart';

// Filter products that are on sale
const hotDealsProducts = products.filter(product => product.onSale);

const HotDealsSwiper: React.FC = () => {
  const { addToCart, getTotalItems } = useCart();
  const [imageErrors, setImageErrors] = useState<{[key: string]: boolean}>({});

  const calculateDiscount = (oldPrice: number, currentPrice: number): number => {
    return Math.round(((oldPrice - currentPrice) / oldPrice) * 100);
  };

  const formatPrice = (price: number): string => {
    return `฿${price.toLocaleString()}`;
  };

  const getFoodTypeColor = (category: string): string => {
    const colors: { [key: string]: string } = {
      dog: 'bg-orange-500',
      cat: 'bg-purple-500',
      rabbit: 'bg-green-500',
      bird: 'bg-blue-500',
      pig: 'bg-pink-500',
      fish: 'bg-cyan-500'
    };
    return colors[category] || 'bg-gray-500';
  };

  const getFoodTypeLabel = (category: string): string => {
    const labels: { [key: string]: string } = {
      dog: 'Dog Food',
      cat: 'Cat Food',
      rabbit: 'Rabbit Food',
      bird: 'Bird Food',
      pig: 'Pig Food',
      fish: 'Fish Food'
    };
    return labels[category] || 'Pet Food';
  };

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    console.log(`Added ${product.name} to cart! Total items: ${getTotalItems() + 1}`);
  };

  const handleImageError = (productId: string) => {
    setImageErrors(prev => ({ ...prev, [productId]: true }));
  };

  // Check if the image is an emoji or a file path
  const isEmoji = (image: string): boolean => {
    return image.length <= 4 && !image.includes('/');
  };

  return (
    <div className="w-full max-w-7xl mx-auto px-4 py-12 relative">
      {/* Section Header */}
      <div className="text-center mb-16 relative">
        <div className="inline-flex items-center justify-center gap-4 mb-6">
          <Flame className="w-12 h-12 text-orange-500" />
          <h2 className="text-6xl font-black bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 bg-clip-text text-transparent">
            HOT DEALS
          </h2>
          <Flame className="w-12 h-12 text-red-500" />
        </div>
        
        <div className="flex items-center justify-center gap-2 text-red-500 mb-6">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="w-6 h-6 fill-current" />
          ))}
        </div>
        
        <div className="text-2xl font-bold">
          <span className="text-gray-900">Limited Time </span>
          <span className="text-orange-500">Offers</span>
        </div>
      </div>

      {/* Large Product Cards Swiper */}
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        spaceBetween={15}
        slidesPerView={4}
        navigation={true}
        pagination={{ 
          clickable: true,
          bulletClass: 'swiper-pagination-bullet !bg-gradient-to-r !from-red-500 !to-orange-500 !w-4 !h-4',
          bulletActiveClass: 'swiper-pagination-bullet-active !scale-125'
        }}
        autoplay={{
          delay: 4000,
          disableOnInteraction: false,
        }}
        loop={true}
        breakpoints={{
          320: {
            slidesPerView: 1,
            spaceBetween: 30,
          },
          640: {
            slidesPerView: 2,
            spaceBetween: 30,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 30,
          },
          1024: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
          1200: {
            slidesPerView: 4,
            spaceBetween: 30,
          },
        }}
        className="hot-deals-swiper !pb-20"
      >
        {hotDealsProducts.map((product: Product) => (
          <SwiperSlide key={product.id}>
            <div className="bg-white rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 h-[580px] relative group transform hover:scale-105">
              
              {/* Food Type Badge */}
              <div className="absolute top-6 right-6 z-10">
                <span className={`${getFoodTypeColor(product.category)} text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg`}>
                  {getFoodTypeLabel(product.category)}
                </span>
              </div>

              {/* Sale Badge */}
              {product.oldPrice && (
                <div className="absolute top-6 left-6 z-10">
                  <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                    SALE -{calculateDiscount(product.oldPrice, product.currentPrice)}%
                  </span>
                </div>
              )}

              {/* Large Product Image Section */}
              <div className="relative bg-gray-50 h-80 flex items-center justify-center p-12">
                {isEmoji(product.image) || imageErrors[product.id] ? (
                  // Display emoji or fallback
                  <div className="text-8xl text-center transform group-hover:scale-110 transition-transform duration-300">
                    {isEmoji(product.image) ? product.image : '📦'}
                  </div>
                ) : (
                  // Display actual image
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-300"
                    onError={() => handleImageError(product.id)}
                    loading="lazy"
                  />
                )}
              </div>

              {/* Product Info */}
              <div className="p-6 flex flex-col h-52">
                <div className="mb-4 flex-grow">
                  <span className="text-gray-500 text-sm font-medium">{product.brand}</span>
                  <h3 className="font-bold text-gray-900 text-lg mt-1 leading-tight line-clamp-2">
                    {product.name}
                  </h3>
                  <p className="text-gray-600 text-sm mt-1">Size: {product.size}</p>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xl font-bold text-red-600">
                      {formatPrice(product.currentPrice)}
                    </span>
                    {product.oldPrice && (
                      <span className="text-gray-400 line-through text-sm">
                        {formatPrice(product.oldPrice)}
                      </span>
                    )}
                  </div>
                  {product.oldPrice && (
                    <div className="text-green-600 text-sm font-medium">
                      Save {formatPrice(product.oldPrice - product.currentPrice)}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="flex-1 bg-red-500 hover:bg-red-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                  
                  <button className="p-3 border border-gray-200 hover:border-red-300 hover:bg-red-50 rounded-lg transition-all duration-200">
                    <Heart className="w-5 h-5 text-gray-400 hover:text-red-500" />
                  </button>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HotDealsSwiper;