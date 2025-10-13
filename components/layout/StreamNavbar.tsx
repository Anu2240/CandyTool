// Navbar.tsx

'use client'; 

import React, { useState, useEffect } from 'react';
import { 
  Menu, X, // For mobile menu
  ToolCase, // Tools ke liye
  Phone, Mail, // Contact ke liye Mail use karenge
  Info, // About ke liye
  Send, 
  UserCircle,
  ToolCaseIcon,
} from 'lucide-react'; 
// DropdownItem ko import karein (agar aapne use /components mein rakha hai)
import { DropdownItem } from '../comman/DropdownItem'; 

// Dropdown Data
const serviceMenu = [
    { name: 'Youtube Video Downloader', href: '/services/player' },
    { name: 'Instagram Video Downloader', href: '/services/download' },
    
];

const toolMenu = [
    { name: 'Temp Mail', href: '/tools/link-gen' },
    { name: 'Bomber', href: '/tools/extractor' },
    { name: 'Bulk Converter', href: '/tools/converter' },
];


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) { 
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 border-b border-slate-700/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center space-x-2 group cursor-pointer">
            <div className="bg-blue-600 rounded-lg p-1.5 group-hover:bg-blue-500 transition-colors">
              <svg /* ... Logo SVG ... */
                className="w-6 h-6 text-white"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M13.5 2c-5.621 0-10.211 4.443-10.475 10h-3.025l5 6.625 5-6.625h-2.975c.257-3.351 3.06-6 6.475-6 3.584 0 6.5 2.916 6.5 6.5s-2.916 6.5-6.5 6.5c-1.863 0-3.542-.793-4.728-2.053l-2.427 3.216c1.877 1.754 4.389 2.837 7.155 2.837 5.79 0 10.5-4.71 10.5-10.5s-4.71-10.5-10.5-10.5z"/>
              </svg>
            </div>
            <span className="text-white text-xl font-bold tracking-tight">CandyTool</span>
          </div>

          {/* 3. Desktop Navigation Links (md:flex) */}
          <div className="hidden md:flex items-center space-x-3">
            
            {/* ★ Dropdown: Services */}
            <DropdownItem name="Services" icon={Menu} menuItems={serviceMenu} />
            
            {/* ★ Dropdown: Tools */}
            <DropdownItem name="Tools" icon={ToolCaseIcon} menuItems={toolMenu} />
            
            {/* ★ Fixed Link: About (Icon changed to Info) */}
            <a href="/about" className="flex items-center space-x-2 px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200">
              <Info size={16} /> 
              <span className="text-sm font-medium">About</span>
            </a>
            
            {/* ★ Fixed Link: Contact (Icon changed to Mail) */}
            <a href="/contact" className="flex items-center space-x-2 px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all duration-200">
              <Mail size={16} /> 
              <span className="text-sm font-medium">Contact</span>
            </a>

            {/* Telegram Bot */}
            <button className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/20 hover:shadow-blue-500/30 transition-all duration-200">
              <Send size={16} />
              <span className="text-sm font-medium">Join Telegram</span>
            </button>
          </div>

          {/* 4. Mobile menu button (Hamburger/X Icon) */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-colors"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* 5. Mobile Menu Content (No Dropdowns, just flat links) */}
      <div 
        className={`md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-screen' : 'max-h-0 overflow-hidden'
        }`}
      >
        <div className="px-4 pt-2 pb-4 space-y-2 border-t border-slate-700/50">
          
          {/* Services - Mobile Links */}
          {serviceMenu.map(item => (
            <a key={item.name} href={item.href} className="w-full flex items-center space-x-2 px-4 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all">
                <Menu size={16} /> <span className="text-sm font-medium">{item.name}</span>
            </a>
          ))}

          {/* Tools - Mobile Links */}
          {toolMenu.map(item => (
            <a key={item.name} href={item.href} className="w-full flex items-center space-x-2 px-4 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all">
                <ToolCaseIcon size={16} /> <span className="text-sm font-medium">{item.name}</span>
            </a>
          ))}
          
          {/* About */}
          <a href="/about" className="w-full flex items-center space-x-2 px-4 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all">
            <Info size={16} />
            <span className="text-sm font-medium">About</span>
          </a>
          
          {/* Contact */}
          <a href="/contact" className="w-full flex items-center space-x-2 px-4 py-2.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-700/50 transition-all">
            <Mail size={16} />
            <span className="text-sm font-medium">Contact</span>
          </a>
          
          {/* Telegram Bot */}
          <button className="w-full flex items-center space-x-2 px-4 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition-all">
            <Send size={16} />
            <span className="text-sm font-medium">Join Telegram</span>
          </button>
          
        </div>
      </div>
    </nav>
  );
}