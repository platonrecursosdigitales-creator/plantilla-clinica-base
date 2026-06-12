import { type ReactNode } from 'react';
import { motion } from 'framer-motion';

interface NavyCardProps {
  children: ReactNode;
  className?: string;
  highlight?: string;
}

export function NavyCard({ children, className = '', highlight }: NavyCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`
        bg-navy rounded-2xl p-8
        shadow-xl shadow-navy/30
        border border-navy-secondary/50
        relative overflow-hidden
        ${className}
      `}
    >
      {/* Subtle aqua accent line at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-aqua via-electric-alt to-aqua opacity-60" />

      <div className="relative z-10">
        {highlight && (
          <span className="text-aqua font-black text-4xl md:text-5xl block mb-3 tracking-tight uppercase">
            {highlight}
          </span>
        )}
        <div className="text-white">{children}</div>
      </div>
    </motion.div>
  );
}
