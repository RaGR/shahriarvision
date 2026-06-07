/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import SkyBlueAbstractGraphic from './SkyBlueAbstractGraphic';

interface PremiumVisualFrameProps {
  src: string;
  alt: string;
  fallbackPreset: 'branding' | 'org-chart' | 'crm' | 'erp' | 'business-plan' | 'swot' | 'human-resources' | 'sales-growth' | 'digital-marketing' | 'general';
  className?: string;
  overlayLabel?: string;
  aspectClass?: string;
}

const STOCK_IMAGES: Record<string, string> = {
  '/input_file_0.png': 'https://images.unsplash.com/photo-1542744094-3a31f103e35f?auto=format&fit=crop&w=1200&q=80', // Team strategy meeting
  '/input_file_2.png': 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80',  // Warm professional business leader 
  '/input_file_3.png': 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',  // Leader sitting desk
  '/input_file_4.png': 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80',  // Confident executive standing next to office plant
  '/input_file_5.png': 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&w=1200&q=80', // Minimal modern boardroom
};

export default function PremiumVisualFrame({
  src,
  alt,
  fallbackPreset,
  className = '',
  overlayLabel,
  aspectClass = 'aspect-3/4'
}: PremiumVisualFrameProps) {
  const [hasError, setHasError] = useState(false);

  // Check if src is mapped to a high-end royalty free professional stock photo
  const finalSrc = STOCK_IMAGES[src] || src;

  return (
    <div className={`relative border border-sky-100 rounded-3xl overflow-hidden shadow-xl bg-white transition-all duration-300 group ${aspectClass} ${className}`}>
      {hasError ? (
        <div className="w-full h-full min-h-[280px]">
          <SkyBlueAbstractGraphic 
            preset={fallbackPreset} 
            className="w-full h-full border-none rounded-none bg-gradient-to-br from-white to-sky-50/50" 
          />
        </div>
      ) : (
        <div className="relative w-full h-full overflow-hidden">
          {/* Subtle premium glass glow background */}
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#0ea5e9]/10 to-transparent pointer-events-none" />
          
          <img 
            src={finalSrc} 
            alt={alt} 
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-all duration-700 ease-out"
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
          />
          
          {/* Dynamic sky-blue/orange subtle accent gradient mask */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
          
          {overlayLabel && (
            <div className="absolute bottom-4 left-4 right-4 bg-slate-950/85 backdrop-blur-md text-white px-3 py-2 border border-sky-500/10 rounded-xl text-center shadow-lg pointer-events-none">
              <span className="text-[#7dd3fc] font-bold block text-[11px] mb-0.5">{overlayLabel}</span>
              <span className="text-[9px] text-gray-400 block font-light">مجموعه هدایت توسعه شهریار ویژن</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
