'use client';

import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '@/data/portfolio';
import type { NavSectionId } from '@/types/portfolio';
import { cn } from '@/lib/utils';
import Image from 'next/image';
import Logo from '@/src/assets/images/Logo_new.png'

interface NavbarProps {
  onDownloadCv: () => void;
}

export default function Navbar({ onDownloadCv }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main section[id]')
    );
    if (!sections.length || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id') as NavSectionId | null;
            if (id) {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: NavSectionId) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-surface/85 backdrop-blur-md border-b border-outline-variant/40">
      <div className="max-w-[1200px] mx-auto px-6 h-[72px] flex items-center justify-between gap-8">
        <a
          href="#home"
          onClick={() => handleNavClick('home')}
          className="font-display text-[20px] leading-[28px] tracking-tight font-semibold text-on-surface flex items-center whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
        >
          <Image src={Logo} alt='logoImg' width={30} height={30} className='w-8 h-8 mr-2'/>
          <span>{PROFILE.brand}</span>
          <span className="text-primary-container">.</span>
        </a>

        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={() => handleNavClick(item.id)}
                className={cn(
                  'font-label text-[14px] leading-[20px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 hover:underline underline-offset-4',
                  isActive
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-on-surface'
                )}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onDownloadCv}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-primary-container text-on-primary-container font-label text-[14px] leading-[20px] font-semibold hover:bg-primary hover:text-on-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <Download className="w-[17px] h-[17px]" aria-hidden="true" />
            <span>Download CV</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded bg-surface-container text-on-surface border border-outline-variant/60 hover:border-primary transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-surface-container-low border-t border-outline-variant/40 px-6 py-4"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    'py-2.5 font-label text-[14px] leading-[20px] font-semibold transition-colors duration-150',
                    isActive
                      ? 'text-primary'
                      : 'text-on-surface-variant hover:text-on-surface'
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
