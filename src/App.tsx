// src/App.tsx
import React, { useState } from 'react';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import HomePage from './components/home/HomePage';
import CategoryPage from './components/product/CategoryPage';
import CartPage from './components/home/CartPage';
import { CartProvider } from './hooks/useCart';
import { products } from './data/products';
import { getCategoryName, scrollToElement } from './utils/helpers';
import type { Product, CurrentView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<CurrentView>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const handleCategoryClick = (slug: string) => {
    setCurrentView(slug);
    window.scrollTo(0, 0);
  };

  const handleHomeClick = () => {
    setCurrentView('home');
    window.scrollTo(0, 0);
  };

  const handleShopNowClick = () => {
    scrollToElement('categories');
  };

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    console.log('Product clicked:', product.name);
  };

  const handleCartToggle = () => {
    setCurrentView('cart');
    window.scrollTo(0, 0);
  };

  const getCurrentCategoryProducts = () => {
    if (currentView === 'home' || currentView === 'cart') return [];
    return products.filter(product => product.category === currentView);
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-gray-50">
        <Header 
          onHomeClick={handleHomeClick} 
          onCartClick={handleCartToggle}
        />
        
        <main>
          {currentView === 'home' ? (
            <HomePage 
              onCategoryClick={handleCategoryClick}
              onShopNowClick={handleShopNowClick}
              products={products}
              onProductClick={handleProductClick}
            />
          ) : currentView === 'cart' ? (
            <CartPage />
          ) : (
            <CategoryPage
              categoryName={getCategoryName(currentView)}
              products={getCurrentCategoryProducts()}
              onBackClick={handleHomeClick}
              onProductClick={handleProductClick}
            />
          )}
        </main>
        
        <Footer />
      </div>
    </CartProvider>
  );
};

export default App;