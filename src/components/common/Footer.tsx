// src/components/common/Footer.tsx
import React from 'react';
import { Bell } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 via-black to-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center text-2xl font-bold mb-6">
              <Bell className="mr-3 h-8 w-8" />
              Winner Pet Shop
            </div>
            
            <div className="space-y-4">
              {/* Shopee */}
              <div className="flex items-center space-x-3">
                <div className="bg-orange-600 p-3 rounded-full cursor-pointer hover:bg-orange-700 transition-colors">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                  </svg>
                </div>
                <span className="text-white text-base">Shopee: winner pet shop</span>
              </div>
              
              {/* Lazada */}
              <div className="flex items-center space-x-3">
                <div className="bg-orange-500 p-3 rounded-full cursor-pointer hover:bg-orange-600 transition-colors">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M2 2h20v20H2V2zm18 18V4H4v16h16zM6 6h12v2H6V6zm0 4h12v2H6v-2zm0 4h8v2H6v-2z"/>
                  </svg>
                </div>
                <span className="text-white text-base">Lazada: winner pet shop</span>
              </div>
              
              {/* TikTok */}
              <div className="flex items-center space-x-3">
                <div className="bg-black p-3 rounded-full cursor-pointer hover:bg-gray-800 transition-colors">
                  <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43V7.56a8.16 8.16 0 0 0 4.77 1.52V5.71a4.85 4.85 0 0 1-.86-.1z"/>
                  </svg>
                </div>
                <span className="text-white text-base">TikTok: winner pet shop</span>
              </div>
            </div>
          </div>
          
          {/* Contact Information */}
          <div>
            <h3 className="font-bold mb-6 text-xl">Contact</h3>
            <ul className="space-y-3 text-base text-white">
              <li>📍 123 Pet Street, Bangkok 10110</li>
              <li>📞 +66 2-123-4567</li>
              <li>📧 info@winnerpet.com</li>
              <li>🕒 Mon-Fri: 9AM-6PM</li>
              <li>🕒 Sat-Sun: 10AM-5PM</li>
            </ul>
          </div>
          
          {/* Categories */}
          <div>
            <h3 className="font-bold mb-6 text-xl">Categories</h3>
            <ul className="space-y-3 text-base text-white">
              <li><a href="#" className="hover:text-orange-400 transition-colors">Dog Food</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Cat Food</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Bird Food</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Fish Food</a></li>
              <li><a href="#" className="hover:text-orange-400 transition-colors">Small Pets</a></li>
            </ul>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-white text-base">
          <p>&copy; 2025 Winner Pet Food. All rights reserved. Made with ❤️ for pet lovers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;