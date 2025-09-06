// src/components/home/HeroSection.tsx
import React from 'react';

interface HeroSectionProps {
  onShopNowClick: () => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onShopNowClick }) => {
  return (
    <section className="w-full bg-gradient-to-r from-orange-100 to-orange-200 flex justify-center">
      <div className="relative w-full  mx-auto max-h-[700px] overflow-hidden">
        {/* You can replace this with your actual banner image */}
        <img 
          src="/dogBanner2.png" 
          alt="Winner Pet Shop Banner" 
          className="w-full h-auto "
        />
        
        {/* Optional: If you want to overlay content on the image, uncomment this section */}
        {/* 
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent flex items-center">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <div className="max-w-2xl">
              <h1 className="text-4xl md:text-6xl font-bold mb-4 text-white">
                🐾 Winner Pet Shop 🐾
              </h1>
              <p className="text-lg md:text-2xl mb-8 text-white opacity-90">
                Premium nutrition for your beloved pets
              </p>
              <button 
                onClick={onShopNowClick}
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-bold transform hover:scale-105 transition-all duration-300 shadow-lg"
              >
                SHOP NOW
              </button>
            </div>
          </div>
        </div>
        */}
        
        {/* Fallback Hero Content (if image doesn't load or you want content below image) */}
        <div className="w-full h-96 bg-gradient-to-r from-orange-300 to-orange-500 flex items-center justify-center">
          <div className="text-center text-white px-6">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">
              🐾 Winner Pet Shop 🐾
            </h1>
            <p className="text-lg md:text-2xl mb-8 opacity-90">
              Premium nutrition for your beloved pets
            </p>
            <button 
              onClick={onShopNowClick}
              className="bg-white text-orange-500 px-8 py-4 rounded-full text-lg font-bold transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              SHOP NOW
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;