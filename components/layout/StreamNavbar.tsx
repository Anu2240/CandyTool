'use client'; // Client Component hook use karne ke liye zaroori

import React, { useState, useEffect } from 'react';
// Lucide-react Icons ko hum directly use karenge
import { Phone, Heart, Send, Download, CircleUser as UserCircle, Menu, X } from 'lucide-react';

export default function Navbar() {
  // ★ 1. State for Mobile Menu
  const [isOpen, setIsOpen] = useState(false);

  // Mobile se Desktop mode aane par menu ko band karna
  useEffect(() => {
    const handleResize = () => {
      // 'md' breakpoint (768px) se bada hone par menu band kar dein
      if (window.innerWidth >= 768) { 
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // ★ 2. Navbar Component Returns
  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center space-x-2 group cursor-pointer">
            <div className="bg-blue-600 rounded-lg p-1.5 group-hover:bg-blue-500 transition-colors">
              <svg
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                {/* Logo Path */}
                <path d="M13.5 2c-5.621 0-10.211 4.443-10.475 10h-3.025l5 6.625 5-6.625h-2.975c.257-3.351 3.06-6 6.475-6 3.584 0 6.5 2.916 6.5 6.5s-2.916 6.5-6.5 6.5c-1.863 0-3.542-.793-4.728-2.053l-2.427 3.216c1.877 1.754 4.389 2.837 7.155 2.837 5.79 0 10.5-4.71 10.5-10.5s-4.71-10.5-10.5-10.5z"/>
              </svg>
            </div>
            <span className="text-white text-xl font-bold tracking-tight">
              iTeraPlay
            </span>
          </div>

          {/* 3. Desktop Navigation Links (md:flex) */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Saare buttons yahan par hain */}
            
            {/* Contact */}
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200">
              <Phone size={16} /> {/* Icon size fixed */}
              <span className="text-sm font-medium">Contact</span>
            </button>

            {/* Donate */}
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200">
              <Heart size={16} /> {/* Icon size fixed */}
              <span className="text-sm font-medium">Donate</span>
            </button>
            
            {/* Baki buttons bhi yahan copy-paste kar dein */}

            {/* Telegram Bot */}
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 transition-all duration-200">
              <Send size={16} />
              <span className="text-sm font-medium">Telegram Bot</span>
            </button>

            {/* Download Extension */}
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 text-white hover:from-blue-500 hover:to-emerald-400 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 transition-all duration-200">
              <Download size={16} />
              <span className="text-sm font-medium">Download Extension</span>
            </button>

            {/* Login/Signup */}
            <button className="flex items-center space-x-2 px-5 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:from-amber-400 hover:to-orange-400 shadow-lg shadow-amber-500/20 hover:shadow-amber-400/30 transition-all duration-200 font-medium">
              <UserCircle size={16} />
              <span className="text-sm">Login / Signup</span>
            </button>
          </div>

          {/* 4. Mobile menu button (Hamburger/X Icon) */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-colors"
            >
              {/* Conditional rendering: Icon change */}
              {isOpen ? (
                <X className="w-6 h-6" /> // Close Icon
              ) : (
                <Menu className="w-6 h-6" /> // Hamburger Icon
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 5. Mobile Menu - Conditionaly Rendered */}
      {/* Tailwind transition ka upyog karte hue */}
      <div 
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen' : 'max-h-0 overflow-hidden'
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-2 border-t border-slate-700/50">
          
          {/* Saare buttons w-full ke saath yahan repeat honge */}
          
          {/* Contact */}
          <button className="w-full flex items-center space-x-2 px-4 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all">
            <Phone size={16} />
            <span className="text-sm font-medium">Contact</span>
          </button>
          
          {/* Donate */}
          <button className="w-full flex items-center space-x-2 px-4 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all">
            <Heart size={16} />
            <span className="text-sm font-medium">Donate</span>
          </button>
          
          {/* Telegram Bot */}
          <button className="w-full flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-all">
            <Send size={16} />
            <span className="text-sm font-medium">Telegram Bot</span>
          </button>
          
          {/* Download Extension */}
          <button className="w-full flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-blue-600 to-emerald-500 text-white transition-all">
            <Download size={16} />
            <span className="text-sm font-medium">Download Extension</span>
          </button>
          
          {/* Login/Signup */}
          <button className="w-full flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white font-medium transition-all">
            <UserCircle size={16} />
            <span className="text-sm">Login / Signup</span>
          </button>

        </div>
      </div>
    </nav>
  );
}