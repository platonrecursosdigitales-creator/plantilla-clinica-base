import { motion } from 'framer-motion';
import { siteConfig } from '../../site.config';
import { Button } from '../ui/Button';

export function PromotionSection() {
  const promo = siteConfig.promotions;

  return (
    <section id="promociones" className="py-20 relative overflow-hidden bg-electric text-white border-y border-white/10">
      <div className="absolute inset-0 bg-navy/20 pointer-events-none" />
      {/* Isotipo watermark sutil */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-[0.03] pointer-events-none">
        <img src={siteConfig.logo} alt="" aria-hidden="true" className="w-full h-full" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block text-aqua font-semibold italic text-sm md:text-base tracking-wide mb-4">
            {promo.badge}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black mb-6 leading-tight tracking-tight">
            {promo.highlight}
          </h2>
          <p className="text-white/80 text-lg md:text-xl font-medium mb-10 max-w-2xl mx-auto leading-relaxed">
            {promo.description}
          </p>

          <Button
            variant="outline"
            size="lg"
            href={siteConfig.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border-white text-white hover:bg-white hover:text-navy"
          >
            {promo.ctaText}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
