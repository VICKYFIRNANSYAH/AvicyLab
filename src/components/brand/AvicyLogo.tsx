'use client';

import React from 'react';
import Image from 'next/image';

interface AvicyLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  className?: string;
}

export default function AvicyLogo({ size = 'md', showSubtitle = true, className = '' }: AvicyLogoProps) {
  const iconSizes = {
    sm: 'w-8 h-8 sm:w-9 sm:h-9',
    md: 'w-10 h-10 sm:w-11 sm:h-11',
    lg: 'w-14 h-14 sm:w-16 sm:h-16',
  };

  const pixelDimensions = {
    sm: 36,
    md: 44,
    lg: 64,
  };

  const textSizes = {
    sm: 'text-base sm:text-lg',
    md: 'text-lg sm:text-xl',
    lg: 'text-2xl',
  };

  return (
    <div className={`flex items-center gap-2.5 group cursor-pointer select-none ${className}`}>
      {/* Permanent AVICY Education Emblem Image */}
      <div
        className={`${iconSizes[size]} relative rounded-2xl overflow-hidden shadow-md shadow-emerald-500/20 group-hover:shadow-emerald-500/35 group-hover:scale-105 transition-all duration-300 border border-emerald-500/30 bg-white dark:bg-slate-900 flex items-center justify-center shrink-0`}
      >
        <Image
          src="/images/avicy-logo.png"
          alt="AVICY Education Logo"
          width={pixelDimensions[size]}
          height={pixelDimensions[size]}
          className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-300"
          priority
        />
      </div>

      {/* Brand Wordmark */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5 leading-none">
          <span className={`${textSizes[size]} font-black tracking-tight text-slate-900 dark:text-white flex items-center`}>
            AVICY<span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent ml-0.5">LAB</span>
          </span>
          <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/80 uppercase tracking-widest">
            EdTech
          </span>
        </div>
        {showSubtitle && (
          <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide mt-0.5">
            Avicy Education Ecosystem
          </p>
        )}
      </div>
    </div>
  );
}
