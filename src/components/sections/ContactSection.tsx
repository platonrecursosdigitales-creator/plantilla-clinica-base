import { motion } from 'framer-motion';
import { PhoneIcon, MapPinIcon, CalendarIcon, ClockIcon } from '../ui/Icons';
import { siteConfig } from '../../site.config';
import { Button } from '../ui/Button';

export function ContactSection() {
  return (
    <section id="contacto" className="py-24 bg-off-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy mb-4 tracking-tight"
          >
            Visítanos en <span className="text-electric">{siteConfig.city}</span>
          </motion.h2>
          <p className="text-navy/60 text-lg max-w-2xl mx-auto font-medium">
            Instalaciones cómodas y modernas de fácil acceso. Agenda tu cita y conoce a nuestro equipo de especialistas.
          </p>
        </div>

        <div className="bg-white rounded-[2rem] shadow-[0_10px_40px_-10px_rgba(6,23,104,0.1)] border border-gray-soft overflow-hidden">
          <div className="grid lg:grid-cols-5 h-full">
            
            {/* Info Side */}
            <div className="lg:col-span-2 p-8 lg:p-12 flex flex-col justify-center bg-gradient-to-br from-white to-gray-blue/20 relative">
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.83-1.66 1.66-.83-.83.83-.83zM27.83 0l.83.83-1.66 1.66-.83-.83.83-.83zM40.83 0l.83.83-1.66 1.66-.83-.83.83-.83z' fill='%23061768' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`, backgroundSize: '30px 30px' }} />

              <div className="relative z-10 space-y-8">
                
                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-electric/10 rounded-full flex items-center justify-center shrink-0">
                    <MapPinIcon className="w-6 h-6 text-electric" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy text-xl mb-1">Ubicación</h3>
                    <p className="text-navy/70 leading-relaxed font-medium mb-3">
                      {siteConfig.address}
                    </p>
                    <a 
                      href={siteConfig.mapsUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-electric font-bold text-sm hover:text-navy transition-colors uppercase tracking-wide"
                    >
                      Ver en Google Maps &rarr;
                    </a>
                  </div>
                </div>

                {/* Schedule */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-electric/10 rounded-full flex items-center justify-center shrink-0">
                    <ClockIcon className="w-6 h-6 text-electric" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy text-xl mb-1">Horario</h3>
                    <p className="text-navy/70 leading-relaxed font-medium">
                      {siteConfig.schedule.weekdays} <br />
                      {siteConfig.schedule.saturday}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-electric/10 rounded-full flex items-center justify-center shrink-0">
                    <PhoneIcon className="w-6 h-6 text-electric" />
                  </div>
                  <div>
                    <h3 className="font-bold text-navy text-xl mb-1">Contacto Directo</h3>
                    <a href={siteConfig.phoneHref} className="text-navy/70 hover:text-electric transition-colors font-medium text-lg">
                      {siteConfig.phone}
                    </a>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-soft">
                  <Button variant="primary" className="w-full justify-center" size="lg" href={siteConfig.whatsappUrl} target="_blank">
                    <CalendarIcon className="w-5 h-5" />
                    {siteConfig.cta.primary}
                  </Button>
                </div>
                
              </div>
            </div>

            {/* Map Side */}
            <div className="lg:col-span-3 min-h-[400px] bg-gray-200 relative">
              <iframe
                src={siteConfig.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'contrast(1.05) opacity(0.95)' }}
                allowFullScreen={true}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Ubicación Dental Pro Group"
                className="absolute inset-0 w-full h-full"
              />
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
}
