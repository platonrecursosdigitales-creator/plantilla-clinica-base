import { motion } from 'framer-motion';
import { siteConfig } from '../../site.config';
import { SectionWrapper } from '../ui/SectionWrapper';

export function ClinicGallery() {
  return (
    <SectionWrapper id="instalaciones" className="py-24 bg-white border-t border-gray-soft/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row gap-12 items-end justify-between mb-16">
          <div className="max-w-2xl">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy mb-6 tracking-tight"
            >
              Atención Clínica y Entorno Seguro
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-navy/70 text-lg font-medium leading-relaxed"
            >
              Creemos que la tranquilidad comienza desde que cruzas nuestra puerta. 
              Nuestras instalaciones están diseñadas para ofrecer un entorno clínico 
              impecable, con tecnología de vanguardia y atención especializada para toda la familia.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6">
          
          {/* Main Large Image: Recepción */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-8 h-[400px] lg:h-[500px] rounded-2xl overflow-hidden relative group"
          >
            <img 
              src={siteConfig.images.recepcion} 
              alt="Recepción y sala de espera" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-6 left-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span className="bg-electric text-white font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full mb-2 inline-block">Nuestras Instalaciones</span>
              <h3 className="text-white font-bold text-xl">Sala de espera confortable</h3>
            </div>
          </motion.div>

          {/* Top Right: Laser Procedure */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-4 h-[400px] lg:h-[500px] rounded-2xl overflow-hidden relative group"
          >
            <img 
              src={siteConfig.images.laser} 
              alt="Tratamiento Láser Especializado" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-6 left-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span className="bg-aqua text-navy font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full mb-2 inline-block">Tecnología</span>
              <h3 className="text-white font-bold text-xl">Tratamientos Especializados</h3>
            </div>
          </motion.div>

          {/* Bottom Left: Adult Patient */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-6 h-[300px] rounded-2xl overflow-hidden relative group"
          >
            <img 
              src={siteConfig.images.consultaDental} 
              alt="Atención Clínica Profesional" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-6 left-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span className="bg-electric text-white font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full mb-2 inline-block">Atención Clínica</span>
              <h3 className="text-white font-bold text-xl">Flujo de consulta premium</h3>
            </div>
          </motion.div>

          {/* Bottom Right: Kid Patient */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="md:col-span-6 h-[300px] rounded-2xl overflow-hidden relative group"
          >
            <img 
              src={siteConfig.images.familia} 
              alt="Atención Dental Familiar" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-6 left-8 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
              <span className="bg-aqua text-navy font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full mb-2 inline-block">Odontopediatría</span>
              <h3 className="text-white font-bold text-xl">Confianza y paciencia</h3>
            </div>
          </motion.div>

        </div>
      </div>
    </SectionWrapper>
  );
}
