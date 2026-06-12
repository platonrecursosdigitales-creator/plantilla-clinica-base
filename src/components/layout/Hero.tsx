import { motion } from 'framer-motion';
import { MapPinIcon, ClockIcon } from '../ui/Icons';
import { Button } from '../ui/Button';
import { siteConfig } from '../../site.config';

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-electric">
      {/* Premium Topographic Background */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M54.627 0l.83.83-1.66 1.66-.83-.83.83-.83zM27.83 0l.83.83-1.66 1.66-.83-.83.83-.83zM40.83 0l.83.83-1.66 1.66-.83-.83.83-.83z' fill='%23FFFFFF' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          backgroundSize: '30px 30px'
        }}
      />
      
      {/* Elegant Glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-electric-light/30 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          
          {/* Left: Copy & Institutional Presence */}
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-[1.1] tracking-tight mb-6">
                Clínica dental en Mérida con atención profesional y cercana
              </h1>
              
              <p className="text-lg sm:text-xl text-white/80 font-medium mb-10 leading-relaxed max-w-xl">
                {siteConfig.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Button variant="primary" size="lg" href={siteConfig.bookingUrl} target="_blank" rel="noopener noreferrer">
                  {siteConfig.cta.primary}
                </Button>
                <Button variant="outline-white" size="lg" href="#ubicacion">
                  {siteConfig.cta.location}
                </Button>
              </div>

              {/* Minimalist Info Block */}
              <div className="flex flex-col sm:flex-row gap-6 sm:gap-10 border-t border-white/10 pt-8">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <MapPinIcon className="w-5 h-5 text-aqua" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">Ubicación</p>
                    <p className="text-white/60 text-sm">Col. {siteConfig.neighborhood}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                    <ClockIcon className="w-5 h-5 text-aqua" />
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">Lunes a Sábado</p>
                    <p className="text-white/60 text-sm">Atención continua</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right: High Quality Medical Image */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative lg:h-[750px] flex items-end justify-center lg:justify-end mt-12 lg:mt-0"
          >
            {/* Soft backdrop for the transparent PNG */}
            <div className="absolute inset-0 bg-gradient-to-t from-electric to-transparent z-10 lg:hidden" />

            <div className="absolute bottom-0 w-[120%] h-3/4 bg-white/5 rounded-full blur-[100px] -z-10" />
            
            <img 
              src={siteConfig.images.heroDoctor} 
              alt="Doctora Dental Pro Group" 
              className="relative z-20 object-contain w-full max-w-[800px] lg:scale-110 origin-bottom right-0 drop-shadow-[0_20px_50px_rgba(6,23,104,0.4)]"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}
