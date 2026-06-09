import React from 'react';

interface LogoProps {
  variant?: 'light' | 'dark' | 'colored';
  className?: string;
}

export default function Logo({ variant = 'dark', className = '' }: LogoProps) {
  // Handle colors based on where we use the logo (white backgrounds vs red backgrounds)
  const isRedBg = variant === 'light';
  
  const emblemColor = isRedBg ? '#E11D48' : '#E11D48'; // Red emblem core
  const circleBg = isRedBg ? '#FFFFFF' : 'transparent';
  const primaryTextColor = isRedBg ? '#FFFFFF' : '#0F172A'; // "GOGA" color
  const secondaryTextColor = isRedBg ? '#FFFFFF' : '#475569'; // "Synergy" color

  return (
    <div className={`flex items-center space-x-3 select-none ${className}`}>
      {/* The Geometric Interlocking GS Emblem */}
      <svg 
        width="44" 
        height="44" 
        viewBox="0 0 100 100" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="transform transition-transform duration-300 hover:rotate-6"
      >
        {/* Outer Solid Circle Shield if on Red background, otherwise clean outline */}
        {isRedBg && <circle cx="50" cy="50" r="48" fill={circleBg} />}
        
        {/* Main Emblem Frame */}
        <circle cx="50" cy="50" r="42" stroke={isRedBg ? '#E11D48' : emblemColor} strokeWidth="7" fill="none" />
        
        {/* Central Vertical Spine */}
        <line x1="50" y1="20" x2="50" y2="80" stroke={isRedBg ? '#E11D48' : emblemColor} strokeWidth="7" strokeLinecap="round" />
        
        {/* Left Side 'G' Logic Loop */}
        <path 
          d="M 50 35 L 34 35 C 24 35, 24 65, 34 65 L 50 65 M 32 50 L 50 50" 
          stroke={isRedBg ? '#E11D48' : emblemColor} 
          strokeWidth="7" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          fill="none" 
        />
        
        {/* Right Side 'S' Logic Loop */}
        <path 
          d="M 50 35 C 64 35, 64 48, 50 50 C 36 52, 36 65, 50 65 L 66 65" 
          stroke={isRedBg ? '#E11D48' : emblemColor} 
          strokeWidth="7" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          fill="none" 
        />
      </svg>

      {/* Typography Layout */}
      <div className="flex flex-col justify-center">
        {/* "GOGA" in a high-end Serif style layout */}
        <span 
          className="text-2xl font-bold tracking-wide uppercase leading-none"
          style={{ color: primaryTextColor, fontFamily: 'Georgia, serif' }}
        >
          GOGA
        </span>
        {/* "Synergy" in clean, modern Sans-Serif style */}
        <span 
          className="text-sm font-medium tracking-wider leading-none mt-1"
          style={{ color: secondaryTextColor }}
        >
          Synergy
        </span>
      </div>
    </div>
  );
}