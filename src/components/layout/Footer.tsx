/**
 * Footer.tsx
 * Footer con columnas de navegación, contacto real y redes sociales,
 * utilizando Lucide Icons para mantener la estética premium.
 */

import { BrandLogo } from './BrandLogo';
import { footerNavTreatments, footerNavAbout } from '@/content/navigation';
import { siteConfig } from '@/config/site.config';
import { Phone, Mail, MapPin } from 'lucide-react';
// Lucide no tiene logo de tiktok/whatsapp por defecto en su core standard, 
// por lo que usamos MessageCircle para WhatsApp o creamos uno simple si es necesario.
// Usaremos Phone para WhatsApp temporal o enlaces directos.

export function Footer() {
  const year = new Date().getFullYear();
  const { business, social } = siteConfig;

  return (
    <footer className="editorial-bg text-white border-t-4 border-[#00C2FF]">
      <div className="wrapper py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">

          {/* Columna 1 — Brand */}
          <div className="space-y-6">
            <BrandLogo variant="white" />
            <p className="text-white/80 text-sm leading-relaxed max-w-xs">
              {business.slogan}.<br />
              Atención personalizada, seguimiento profesional y todo lo que necesitas para sentirte bien cada vez que sonríes.
            </p>
            {/* Redes sociales */}
            <div className="flex gap-4 flex-wrap pt-2">
              {social.facebook && (
                <a href={social.facebook} target="_blank" rel="noopener noreferrer">
                  <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#1877F2] hover:text-white flex items-center justify-center transition-all duration-300 group p-2.5">
                    <img src="/icons/fb-icon.svg" alt="Facebook" className="w-full h-full object-contain brightness-0 invert opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
                  </div>
                </a>
              )}
              {social.instagram && (
                <a href={social.instagram} target="_blank" rel="noopener noreferrer">
                  <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-gradient-to-tr hover:from-yellow-400 hover:via-pink-500 hover:to-purple-500 flex items-center justify-center transition-all duration-300 group p-2.5">
                    <img src="/icons/insta-icon.svg" alt="Instagram" className="w-full h-full object-contain brightness-0 invert opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
                  </div>
                </a>
              )}
              {social.youtube && (
                <a href={social.youtube} target="_blank" rel="noopener noreferrer">
                  <div className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#FF0000] flex items-center justify-center transition-all duration-300 group p-2.5">
                    <img src="/icons/youtube-icon.svg" alt="YouTube" className="w-full h-full object-contain brightness-0 invert opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform" />
                  </div>
                </a>
              )}
            </div>
          </div>

          {/* Columna 2 — Tratamientos */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-white/50 mb-6">
              Tratamientos
            </h3>
            <ul className="space-y-3">
              {footerNavTreatments.map((item) => (
                <li key={item.href}>
                  <a href={item.href}
                    className="text-sm text-white/80 hover:text-[#00C2FF] hover:translate-x-1 inline-block transition-all duration-300">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 3 — Acerca */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-white/50 mb-6">
              Acerca de
            </h3>
            <ul className="space-y-3">
              {footerNavAbout.map((item) => (
                <li key={item.href}>
                  <a href={item.href}
                    className="text-sm text-white/80 hover:text-[#00C2FF] hover:translate-x-1 inline-block transition-all duration-300">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Columna 4 — Contacto */}
          <div>
            <h3 className="font-bold text-sm uppercase tracking-widest text-white/50 mb-6">
              Contacto y Ubicaciones
            </h3>
            <ul className="space-y-5">
              {/* Teléfono 1 */}
              <li>
                <a href="tel:9993904434"
                  className="group flex items-start gap-3 text-sm text-white/80 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 text-[#00C2FF] group-hover:scale-110 transition-transform shrink-0" />
                  <div>
                    <span className="block font-bold text-white mb-0.5">Sucursal Mercedes Barrera</span>
                    <span>999 390 4434</span>
                  </div>
                </a>
              </li>
              
              {/* Teléfono 2 */}
              <li>
                <a href="tel:9993900023"
                  className="group flex items-start gap-3 text-sm text-white/80 hover:text-white transition-colors">
                  <Phone className="w-5 h-5 text-[#00C2FF] group-hover:scale-110 transition-transform shrink-0" />
                  <div>
                    <span className="block font-bold text-white mb-0.5">Sucursal Caucel</span>
                    <span>999 390 0023</span>
                  </div>
                </a>
              </li>

              {/* Email */}
              {business.email && (
                <li>
                  <a href={`mailto:${business.email}`}
                    className="group flex items-center gap-3 text-sm text-white/80 hover:text-white transition-colors">
                    <Mail className="w-5 h-5 text-[#00C2FF] group-hover:scale-110 transition-transform shrink-0" />
                    {business.email}
                  </a>
                </li>
              )}

              {/* Dirección compartida */}
              <li className="flex items-start gap-3 text-sm text-white/80">
                <MapPin className="w-5 h-5 text-[#00C2FF] shrink-0" />
                <span className="leading-relaxed">Mérida, Yucatán, México.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Footer inferior */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/50 text-sm font-medium tracking-wide">
            {year} © {business.name}. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <a href="/terminos" className="text-sm text-white/50 hover:text-white transition-colors font-medium">
              Política de Privacidad
            </a>
            <a href="/terminos" className="text-sm text-white/50 hover:text-white transition-colors font-medium">
              Términos de Servicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
