import { siteConfig } from '../../site.config';
import { PhoneIcon, MapPinIcon } from '../ui/Icons';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy pt-20 pb-10 border-t border-navy-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand */}
          <div className="md:col-span-4 lg:col-span-5">
            <img 
              src={siteConfig.logo} 
              alt={siteConfig.name} 
              className="h-10 mb-6 brightness-0 invert"
            />
            <p className="text-white/60 font-medium text-sm leading-relaxed max-w-sm mb-6">
              Atención clínica dental profesional enfocada en brindar la mejor experiencia y calidad de tratamientos para cuidar la salud bucal de tu familia.
            </p>
          </div>

          {/* Contact */}
          <div className="md:col-span-4 lg:col-span-4">
            <h4 className="text-white font-bold tracking-widest text-sm uppercase mb-6">Contacto</h4>
            <ul className="space-y-4">
              <li>
                <a href={siteConfig.phoneHref} className="flex items-start gap-3 text-white/60 hover:text-aqua transition-colors font-medium text-sm">
                  <PhoneIcon className="w-5 h-5 shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-white/60 font-medium text-sm">
                  <MapPinIcon className="w-5 h-5 shrink-0" />
                  <span>{siteConfig.address}</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Schedule */}
          <div className="md:col-span-4 lg:col-span-3">
            <h4 className="text-white font-bold tracking-widest text-sm uppercase mb-6">Horarios</h4>
            <ul className="space-y-3">
              <li className="text-white/60 font-medium text-sm">{siteConfig.schedule.weekdays}</li>
              <li className="text-white/60 font-medium text-sm">{siteConfig.schedule.saturday}</li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-xs font-medium">
            &copy; {currentYear} {siteConfig.name}. Todos los derechos reservados.
          </p>
          <div className="text-white/40 text-xs font-medium">
            Cuidando sonrisas desde {siteConfig.schedule.founded}
          </div>
        </div>
      </div>
    </footer>
  );
}
