'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCityDropdownOpen, setIsCityDropdownOpen] = useState(false);

  const cities = ['Chennai', 'Hyderabad', 'Bangalore', 'Pune', 'Mumbai', 'Delhi', 'Kolkata'];

  return (
    <header className="bg-white shadow-sm border-b">
      {/* Top bar with contact info */}
      <div className="bg-blue-900 text-white py-2">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-6">
            <span className="flex items-center">
              <i className="ri-phone-line mr-2"></i>
              +91 9876543210
            </span>
            <span className="flex items-center">
              <i className="ri-mail-line mr-2"></i>
              support@datastore.com
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <span>Free Shipping on Orders ₹5000+</span>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-2xl font-['Pacifico'] text-blue-900">DataStore</span>
          </Link>

          {/* Search bar */}
          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products, brands, models..."
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              />
              <i className="ri-search-line absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5 flex items-center justify-center"></i>
            </div>
          </div>

          {/* Cart and account */}
          <div className="flex items-center space-x-4">
            <Link href="/cart" className="relative p-2 text-gray-600 hover:text-blue-600 cursor-pointer">
              <i className="ri-shopping-cart-line w-6 h-6 flex items-center justify-center"></i>
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">0</span>
            </Link>
            <Link href="/account" className="p-2 text-gray-600 hover:text-blue-600 cursor-pointer">
              <i className="ri-user-line w-6 h-6 flex items-center justify-center"></i>
            </Link>
          </div>
        </div>

        {/* Navigation */}
        <nav className="mt-4 border-t pt-4">
          <div className="flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer whitespace-nowrap">
              Home
            </Link>
            
            {/* Shop by City dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsCityDropdownOpen(!isCityDropdownOpen)}
                className="flex items-center text-gray-700 hover:text-blue-600 font-medium cursor-pointer whitespace-nowrap"
              >
                Shop by City
                <i className="ri-arrow-down-s-line ml-1 w-4 h-4 flex items-center justify-center"></i>
              </button>
              {isCityDropdownOpen && (
                <div className="absolute top-full left-0 mt-2 bg-white border rounded-lg shadow-lg py-2 z-50 w-48">
                  {cities.map((city) => (
                    <Link 
                      key={city}
                      href={`/city/${city.toLowerCase()}`}
                      className="block px-4 py-2 text-gray-700 hover:bg-blue-50 hover:text-blue-600 cursor-pointer"
                      onClick={() => setIsCityDropdownOpen(false)}
                    >
                      {city}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/data-storage" className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer whitespace-nowrap">
              Data Storage
            </Link>
            <Link href="/systems" className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer whitespace-nowrap">
              Systems
            </Link>
            <Link href="/networking" className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer whitespace-nowrap">
              Networking
            </Link>
            <Link href="/accessories" className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer whitespace-nowrap">
              Accessories
            </Link>
            <Link href="/specials" className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer whitespace-nowrap">
              Specials
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600 font-medium cursor-pointer whitespace-nowrap">
              Contact Us
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}