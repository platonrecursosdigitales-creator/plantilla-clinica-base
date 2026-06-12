import { motion } from 'framer-motion';
import { siteConfig } from '../../site.config';
import { SectionWrapper } from '../ui/SectionWrapper';
import { ToothIcon, ImplantIcon, BracesIcon, SmileIcon, ShieldIcon, BabyToothIcon } from '../ui/Icons';

const serviceIcons: Record<string, React.FC<React.SVGProps<SVGSVGElement>>> = {
  prevencion: ToothIcon,
  ortodoncia: BracesIcon,
  endodoncia: ShieldIcon,
  implantes: ImplantIcon,
  estetica: SmileIcon,
  pediatria: BabyToothIcon,
};

export function ServicesGrid() {
  return (
    <SectionWrapper id="servicios" className="py-24 bg-off-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy mb-6 tracking-tight"
          >
            Nuestros Especialidades
          </motion.h2>
          <p className="text-navy/70 text-lg max-w-2xl mx-auto font-medium">
            Atención clínica integral bajo los más altos estándares de calidad y tecnología.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {siteConfig.services.map((service, i) => {
            const Icon = serviceIcons[service.id] || ToothIcon;

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group bg-white rounded-2xl p-8 border border-gray-soft/60 shadow-[0_4px_20px_-10px_rgba(6,23,104,0.05)] hover:shadow-[0_10px_40px_-10px_rgba(6,23,104,0.1)] transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-xl bg-gray-blue/50 flex items-center justify-center mb-6 group-hover:bg-electric/10 transition-colors">
                  <Icon className="w-7 h-7 text-electric" />
                </div>
                
                <h3 className="text-xl font-bold text-navy mb-3">
                  {service.title}
                </h3>
                
                <p className="text-navy/60 text-base leading-relaxed font-medium">
                  {service.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
