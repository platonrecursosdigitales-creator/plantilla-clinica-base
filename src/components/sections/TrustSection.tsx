import { motion } from 'framer-motion';
import { ShieldIcon, MapPinIcon, ClockIcon, SmileIcon } from '../ui/Icons';
import { siteConfig } from '../../site.config';

export function TrustSection() {
  return (
    <section className="bg-white border-b border-gray-soft/50 py-12 relative z-20 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4 divide-x-0 md:divide-x divide-gray-soft/50">
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center text-center px-4"
          >
            <ShieldIcon className="w-8 h-8 text-electric mb-3" />
            <h4 className="font-bold text-navy text-sm uppercase tracking-wide mb-1">Experiencia</h4>
            <p className="text-navy/60 text-sm font-medium">Cuidando sonrisas desde {siteConfig.schedule.founded}</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center text-center px-4"
          >
            <MapPinIcon className="w-8 h-8 text-electric mb-3" />
            <h4 className="font-bold text-navy text-sm uppercase tracking-wide mb-1">Ubicación</h4>
            <p className="text-navy/60 text-sm font-medium">{siteConfig.neighborhood}, {siteConfig.city}</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col items-center text-center px-4"
          >
            <ClockIcon className="w-8 h-8 text-electric mb-3" />
            <h4 className="font-bold text-navy text-sm uppercase tracking-wide mb-1">Disponibilidad</h4>
            <p className="text-navy/60 text-sm font-medium">Lunes a Sábado</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="flex flex-col items-center text-center px-4"
          >
            <SmileIcon className="w-8 h-8 text-electric mb-3" />
            <h4 className="font-bold text-navy text-sm uppercase tracking-wide mb-1">Especialistas</h4>
            <p className="text-navy/60 text-sm font-medium">Atención integral</p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
