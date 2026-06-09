'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Logo from './Logo';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname();

  // Navigation directory map for automated active index rendering
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Tracking Portal', path: '/track' },
    { name: 'Corporate Profile', path: '/about' },
    { name: 'Contact Desk', path: '/contact' },
  ];

  return (
    <header className="w-full bg-white border-b border-gray-100 sticky top-0 z-[9999]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between relative z-[10000] bg-white">
        
        {/* Integrated Native Vector Logo */}
        <Link href="/" className="transition-opacity duration-200 hover:opacity-90" onClick={() => setIsMenuOpen(false)}>
          <Logo variant="dark" />
        </Link>

        {/* Cinematic Desktop Navigation Menu */}
        <nav className="hidden md:flex items-center space-x-8 text-xs font-black uppercase tracking-wider h-full">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link 
                key={link.path}
                href={link.path} 
                className={`relative flex items-center h-20 transition-colors duration-300 ${
                  isActive ? 'text-brand-red' : 'text-gray-600 hover:text-brand-red'
                }`}
              >
                <span>{link.name}</span>
                
                {/* Desktop Active Bar: Slides into position line layout */}
                <span className={`absolute bottom-0 left-0 h-[3px] bg-brand-red transition-all duration-300 ease-out ${
                  isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                }`} />
              </Link>
            );
          })}
        </nav>

        {/* Action Button & Mobile Hamburger Trigger */}
        <div className="flex items-center space-x-4">
          <Link 
            href="/track" 
            className="hidden sm:inline-block bg-brand-red hover:bg-red-600 text-white px-5 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 active:scale-98"
          >
            Track Cargo
          </Link>

          {/* Premium Hamburger Toggle Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 text-brand-dark focus:outline-none relative w-10 h-10 flex flex-col items-center justify-center rounded-lg hover:bg-gray-50 transition-colors duration-200 z-[10001]"
            aria-label="Toggle Navigation Menu"
            type="button"
          >
            <div className="w-6 h-5 flex flex-col justify-between relative">
              <span className={`w-full h-0.5 bg-brand-dark rounded transform transition-all duration-300 origin-left ${isMenuOpen ? 'rotate-45 translate-x-[3px] translate-y-[-1px]' : ''}`} />
              <span className={`w-full h-0.5 bg-brand-dark rounded transition-all duration-300 ${isMenuOpen ? 'opacity-0 scale-0' : ''}`} />
              <span className={`w-full h-0.5 bg-brand-dark rounded transform transition-all duration-300 origin-left ${isMenuOpen ? '-rotate-45 translate-x-[3px] translate-y-[1px]' : ''}`} />
            </div>
          </button>
        </div>

      </div>

      {/* Mobile Backdrop Overlay */}
      {isMenuOpen && (
        <div 
          className="fixed inset-0 bg-brand-dark/30 backdrop-blur-sm z-[9990] md:hidden transition-opacity duration-300"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mobile Drawer Panel - Optimized with z-[9995] to sit below layout bar safely */}
      <div 
        className={`fixed left-0 right-0 top-20 bg-white border-b border-gray-100 shadow-2xl z-[9995] md:hidden transition-all duration-300 ease-in-out ${
          isMenuOpen 
            ? 'opacity-100 translate-y-0 visible pointer-events-auto' 
            : 'opacity-0 -translate-y-4 invisible pointer-events-none'
        }`}
      >
        <nav className="flex flex-col p-6 space-y-2 bg-white text-xs font-black uppercase tracking-wider">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link 
                key={link.path}
                href={link.path} 
                className={`flex items-center justify-between p-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-red-50 text-brand-red font-black pl-5' 
                    : 'text-brand-dark hover:bg-gray-50 hover:text-brand-red pl-3'
                }`}
                onClick={() => setIsMenuOpen(false)}
              >
                <span>{link.name}</span>
                {isActive && <span className="w-1.5 h-1.5 bg-brand-red rounded-full" />}
              </Link>
            );
          })}
          
          <Link 
            href="/track" 
            className="sm:hidden w-full text-center bg-brand-red text-white py-3.5 mt-4 rounded-xl text-xs font-black uppercase tracking-wider shadow-md block"
            onClick={() => setIsMenuOpen(false)}
          >
            Quick Track Hub
          </Link>
        </nav>
      </div>
    </header>
  );
}