/**
 * Footer.tsx
 * Footer con columnas de navegación, contacto y copyright.
 * Contenido editable desde src/content/
 */

import { BrandLogo } from './BrandLogo';
import { footerNavTreatments, footerNavAbout } from '@/content/navigation';
import { siteConfig } from '@/config/site.config';

export function Footer() {
  const year = new Date().getFullYear();
  const { business, social } = siteConfig;

  return (
    <footer
      className="bg-brand-primary text-white"
      style={{ backgroundImage: 'url(/images/reference/footer-bg.webp)', backgroundSize: 'cover', backgroundBlendMode: 'multiply' }}
    >
      <div className="wrapper py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Columna 1 — Brand */}
          <div>
            <BrandLogo variant="white" className="mb-5" />
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              {business.slogan}
            </p>
            {/* Redes sociales */}
            <div className="flex gap-3 flex-wrap">
              {social.facebook && (
                <a href={social.facebook} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <img src="/icons/fb-icon.svg" alt="Facebook" width={16} height={16} className="brightness-0 invert" />
                </a>
              )}
              {social.instagram && (
                <a href={social.instagram} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <img src="/icons/insta-icon.svg" alt="Instagram" width={16} height={16} className="brightness-0 invert" />
                </a>
              )}
              {social.youtube && (
                <a href={social.youtube} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <img src="/icons/youtube-icon.svg" alt="YouTube" width={16} height={16} className="brightness-0 invert" />
                </a>
              )}
              {social.whatsapp && (
                <a href={`https://wa.me/${social.whatsapp}`} target="_blank" rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                  <img src="/icons/whatsapp-icon-original.svg" alt="WhatsApp" width={16} height={16} className="brightness-0 invert" />
                </a>
              )}
            </div>
          </div>

          {/* Columna 2 — Tratamientos */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white/50 mb-4">
              Tratamientos
            </h3>
            <ul className="space-y-2">
              {footerNavTreatments.map((item) => (
                <li key={item.href}>
                  <a href={item.href}
                    className="text-sm text-white/70 hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3 — Acerca */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white/50 mb-4">
              Acerca de
            </h3>
            <ul className="space-y-2">
              {footerNavAbout.map((item) => (
                <li key={item.href}>
                  <a href={item.href}
                    className="text-sm text-white/70 hover:text-white transition-colors">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4 — Contacto */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-white/50 mb-4">
              Contacto
            </h3>
            <ul className="space-y-3">
              {business.phone && (
                <li>
                  <a href={`tel:${business.phone}`}
                    className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
                    <img src="/icons/phonecall-icon.svg" alt="" width={14} height={14} className="brightness-0 invert opacity-60" />
                    {business.phone}
                  </a>
                </li>
              )}
              {business.email && (
                <li>
                  <a href={`mailto:${business.email}`}
                    className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors">
                    <img src="/icons/mail-icon.svg" alt="" width={14} height={14} className="brightness-0 invert opacity-60" />
                    {business.email}
                  </a>
                </li>
              )}
              {business.address && (
                <li className="flex items-start gap-2 text-sm text-white/70">
                  <span className="mt-0.5">📍</span>
                  <span>{business.address}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Footer inferior */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            {year} © {business.name || 'Nombre de la Clínica'}. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <a href="/terminos" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Política de Privacidad
            </a>
            <a href="/terminos" className="text-xs text-white/40 hover:text-white/70 transition-colors">
              Términos
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
