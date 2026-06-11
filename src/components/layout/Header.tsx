/**
 * Header.tsx
 * Header sticky con logo, navegación desktop y botón menú móvil.
 */

import { useState, useEffect } from 'react';
import { BrandLogo } from './BrandLogo';
import { MobileMenu } from './MobileMenu';
import { mainNav } from '@/content/navigation';
import { siteConfig } from '@/config/site.config';

export function Header() {
  const [scrolled, setScrolled]     = useState(false);
  const [menuOpen, setMenuOpen]     = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-30 transition-all duration-300 ${
          scrolled ? 'header-scrolled' : 'bg-white/80 backdrop-blur-sm'
        }`}
      >
        <div className="wrapper">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <BrandLogo />

            {/* Nav desktop */}
            <nav className="hidden md:flex items-center gap-8" aria-label="Navegación principal">
              {mainNav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm font-medium text-gray-700 hover:text-brand-primary transition-colors relative group"
                >
                  {item.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-primary transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </nav>

            {/* CTAs desktop */}
            <div className="hidden md:flex items-center gap-3">
              {siteConfig.business.phone && (
                <a
                  href={`tel:${siteConfig.business.phone}`}
                  className="flex items-center gap-1.5 text-sm font-medium text-brand-primary hover:text-brand-secondary transition-colors"
                >
                  <img src="/icons/phonecall-icon.svg" alt="" width={16} height={16} />
                  {siteConfig.business.phone}
                </a>
              )}
              <a
                href="/contacto"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-primary text-white text-sm font-semibold rounded-full hover:bg-brand-secondary transition-colors shadow-soft"
              >
                Agendar cita
              </a>
            </div>

            {/* Hamburger móvil */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
            >
              <span className="block w-5 h-0.5 bg-gray-800 mb-1" />
              <span className="block w-5 h-0.5 bg-gray-800 mb-1" />
              <span className="block w-4 h-0.5 bg-gray-800" />
            </button>
          </div>
        </div>
      </header>

      {/* Menú móvil */}
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Espacio para compensar el header fijo */}
      <div className="h-16 md:h-20" aria-hidden="true" />
    </>
  );
}
