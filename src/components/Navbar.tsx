/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Menu, X, ArrowLeft, Phone } from 'lucide-react';

interface NavbarProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export default function Navbar({ currentPage, onPageChange }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'صفحه اصلی' },
    { id: 'about', label: 'درباره ما' },
    { id: 'services_overview', label: 'خدمات تخصصی' },
    { id: 'blog_list', label: 'مجله کسب‌وکار' },
    { id: 'contact', label: 'تماس با ما' },
  ];

  const handleNavClick = (pageId: string) => {
    onPageChange(pageId);
    setIsOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="sticky top-0 z-50 bg-[#1e2329]/95 backdrop-blur-md border-b border-[#2d343f] text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo Section */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('home')}>
            <img 
              src="/input_file_1.png" 
              alt="لوگوی شهریار ویژن" 
              className="h-12 w-auto object-contain cursor-pointer"
              onError={(e) => {
                // Fallback to text logo if image fails or is missing
                e.currentTarget.style.display = 'none';
              }} 
              referrerPolicy="no-referrer"
            />
            <div className="flex flex-col text-right">
              <span className="text-xl font-bold tracking-tight text-white hover:text-orange-400 transition-colors">
                شهریار ویژن
              </span>
              <span className="text-[10px] text-gray-400 tracking-widest leading-none">
                SHAHRIAR VISION
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center space-x-reverse space-x-8">
            {menuItems.map((item) => {
              const isActive = currentPage === item.id || 
                (item.id === 'services_overview' && [
                  'branding', 'business_plan', 'swot', 'org_chart', 
                  'crm', 'erp', 'hr', 'sales_growth', 'digital_marketing'
                ].includes(currentPage)) ||
                (item.id === 'blog_list' && currentPage === 'blog_single');

              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative text-sm font-medium transition-colors duration-200 py-2 cursor-pointer ${
                    isActive 
                      ? 'text-orange-400 font-semibold' 
                      : 'text-gray-300 hover:text-white'
                  }`}
                  id={`nav-item-${item.id}`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 right-0 left-0 h-0.5 bg-orange-400 rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Desktop CTA / Contacts */}
          <div className="hidden lg:flex items-center gap-4">
            <a 
              href="tel:09122478376" 
              className="flex items-center gap-2 text-xs font-mono text-gray-300 hover:text-orange-400 transition-colors"
              id="top-phone-link"
            >
              <Phone className="w-4 h-4 text-orange-400" />
              <span>۰۹۱۲۲۴۷۸۳۷۶</span>
            </a>
            <button
              onClick={() => handleNavClick('consultation_request')}
              className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 shadow-md shadow-orange-500/10 hover:shadow-orange-500/20 flex items-center gap-2 group cursor-pointer"
              id="free-consult-btn"
            >
              <span>درخواست مشاوره فوری</span>
              <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-[#2a303a] focus:outline-none cursor-pointer"
              id="mobile-nav-toggle"
              aria-label="تغییر منوی موبایل"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#1e2329] border-b border-[#2d343f] space-y-1 px-4 pt-2 pb-6">
          {menuItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`block w-full text-right px-3 py-3 rounded-md text-base font-medium transition-colors ${
                  isActive 
                    ? 'bg-orange-500/10 text-orange-400 font-semibold' 
                    : 'text-gray-300 hover:bg-[#2a303a] hover:text-white'
                }`}
                id={`mobile-nav-item-${item.id}`}
              >
                {item.label}
              </button>
            );
          })}
          <div className="pt-4 border-t border-[#2d343f] flex flex-col gap-3">
            <a 
              href="tel:09122478376" 
              className="flex items-center gap-3 px-3 py-2 text-sm text-gray-300 font-mono"
            >
              <Phone className="w-4 h-4 text-orange-400" />
              <span>۰۹۱۲۲۴۷۸۳۷۶</span>
            </a>
            <button
              onClick={() => handleNavClick('consultation_request')}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-lg text-center text-sm font-medium transition-colors"
              id="mobile-free-consult-btn"
            >
              درخواست مشاوره فوری
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
