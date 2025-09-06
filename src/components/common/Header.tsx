// src/components/common/Header.tsx
import React, { useState } from 'react';
import { Search, ShoppingCart, Bell } from 'lucide-react';
import { useCart } from '../../hooks/useCart';

interface HeaderProps {
  onHomeClick: () => void;
  onCartClick: () => void;
}

const Header: React.FC<HeaderProps> = ({ onHomeClick, onCartClick }) => {
  const { getTotalItems } = useCart();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement search functionality
    console.log('Searching for:', searchQuery);
  };

  return (
    <header className="bg-gradient-to-r from-orange-400 to-orange-600 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-5 py-4">
        <div 
          className="flex items-center text-2xl font-bold cursor-pointer hover:opacity-80 transition-opacity"
          onClick={onHomeClick}
        >
          <Bell className="mr-3 h-8 w-8" />
          Winner Pet Shop
        </div>
        
        <nav className="hidden md:flex">
          <ul className="flex space-x-8">
            <li>
              <button 
                onClick={onHomeClick} 
                className="font-medium hover:opacity-80 transition-opacity"
              >
                Home
              </button>
            </li>
            <li>
              <button className="font-medium hover:opacity-80 transition-opacity">
                About
              </button>
            </li>
            <li>
              <button className="font-medium hover:opacity-80 transition-opacity">
                Contact
              </button>
            </li>
            <li>
              <button className="font-medium hover:opacity-80 transition-opacity">
                Blog
              </button>
            </li>
          </ul>
        </nav>
        
        <div className="flex items-center space-x-4">
          <form onSubmit={handleSearch} className="relative hidden sm:block">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-white text-gray-800 px-4 py-2 pr-10 rounded-full outline-none w-48 lg:w-64"
              placeholder="Search products..." 
            />
            <Search className="absolute right-3 top-2.5 h-5 w-5 text-gray-400" />
          </form>
          
          <div 
            onClick={onCartClick}
            className="relative bg-white bg-opacity-20 p-2.5 rounded-full cursor-pointer hover:bg-opacity-30 transition-all"
          >
            <ShoppingCart className="h-6 w-6" />
            {getTotalItems() > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center font-bold">
                {getTotalItems()}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;