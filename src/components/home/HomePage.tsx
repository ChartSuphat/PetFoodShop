// src/components/home/HomePage.tsx
import React from 'react';
import HeroSection from './HeroSection';
import ElegantCategoriesSection from './ElegantCategoriesSection';
import FeaturedDeals from './FeaturedDeals';
import HotDealsSwiper from './HotDealsSwiper';
import Bestseller from './Bestseller'; // Add this import
import type { Product } from '../../types'; // Add this import

interface HomePageProps {
  onCategoryClick: (slug: string) => void;
  onShopNowClick: () => void;
  products: Product[]; // Add this prop
  onProductClick: (product: Product) => void; // Add this prop
}

const HomePage: React.FC<HomePageProps> = ({ 
  onCategoryClick, 
  onShopNowClick,
  products, // Add this
  onProductClick // Add this
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      <HeroSection onShopNowClick={onShopNowClick} />
      <ElegantCategoriesSection onCategoryClick={onCategoryClick} />
      <HotDealsSwiper />
      <Bestseller 
        products={products} 
        onProductClick={onProductClick} 
      />
      <FeaturedDeals />
    </div>
  );
};

export default HomePage;