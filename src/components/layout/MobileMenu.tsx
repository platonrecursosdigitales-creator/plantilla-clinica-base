/**
 * MobileMenu.tsx
 * Menú lateral para móvil. Usa CSS de legacy-special.css.
 */

import { useEffect } from 'react';
import { BrandLogo } from './BrandLogo';
import { mainNav } from '@/content/navigation';
import { siteConfig } from '@/config/site.config';

interface MobileMenuProps {
  isOpen:   boolean;
  onClose:  () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  // Bloquear scroll del body cuando está abierto
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  return (
    <>
      {/* Overlay */}
      <div
        className={`mobile-menu-overlay ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <nav
        className={`mobile-menu-panel ${isOpen ? 'open' : ''}`}
        aria-label="Menú móvil"
        aria-hidden={!isOpen}
      >
        {/* Header del panel */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <BrandLogo />
          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            aria-label="Cerrar menú"
          >
            <img src="/icons/close-black-icon.svg" alt="" width={20} height={20} />
          </button>
        </div>

        {/* Links de navegación */}
        <ul className="py-4">
          {mainNav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={onClose}
                className="flex items-center px-6 py-4 text-lg font-medium text-gray-800 hover:text-brand-primary hover:bg-brand-surface transition-colors border-b border-gray-50"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTAs del panel */}
        <div className="px-6 py-6 space-y-3">
          {siteConfig.business.whatsapp && (
            <a
              href={`https://wa.me/${siteConfig.business.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-full bg-[#25d366] text-white font-semibold text-base transition-transform active:scale-95"
            >
              <img src="/icons/whatsapp-icon-original.svg" alt="" width={20} height={20} />
              WhatsApp
            </a>
          )}
          {siteConfig.business.phone && (
            <a
              href={`tel:${siteConfig.business.phone}`}
              className="flex items-center justify-center gap-2 w-full py-3 px-4 rounded-full border-2 border-brand-primary text-brand-primary font-semibold text-base"
            >
              <img src="/icons/phonecall-icon.svg" alt="" width={18} height={18} />
              Llamar
            </a>
          )}
          <a
            href="/contacto"
            onClick={onClose}
            className="flex items-center justify-center w-full py-3 px-4 rounded-full bg-brand-primary text-white font-semibold text-base"
          >
            Agendar cita
          </a>
        </div>
      </nav>
    </>
  );
}
