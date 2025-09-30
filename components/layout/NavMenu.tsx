// components/NavMenu.tsx

import React from 'react';
import { ChevronDown } from 'lucide-react';

// Menu links ka data structure
const navItems = [
  { name: 'Products', href: '#', hasDropdown: true },
  { name: 'Solutions', href: '#', hasDropdown: true },
  { name: 'Developers', href: '#', hasDropdown: true },
  { name: 'Company', href: '#', hasDropdown: true },
  { name: 'Pricing', href: '#', hasDropdown: true },
  { name: 'Contact', href: '#' },
];

export function NavMenu() {
  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:space-x-8">
      {navItems.map((item) => (
        <a
          key={item.name}
          href={item.href}
          className="flex items-center py-2 lg:py-0 text-sm font-medium text-slate-700 hover:text-slate-900 transition-colors"
        >
          {item.name}
          {item.hasDropdown && (
            // Down Arrow icon agar dropdown hai
            <ChevronDown className="w-3.5 h-3.5 ml-1.5 text-slate-500" />
          )}
        </a>
      ))}
    </div>
  );
}