import React from 'react';
import { motion } from 'framer-motion';

interface AnimatedIconProps {
  children: React.ReactNode;
  className?: string;
  ariaLabel?: string;
  isInteractive?: boolean;
}

export const AnimatedIcon: React.FC<AnimatedIconProps> = ({ 
  children, 
  className = "", 
  ariaLabel,
  isInteractive = true
}) => {
  // Animación base suave
  const hoverAnim = isInteractive ? { scale: 1.05, rotate: 2 } : {};
  const tapAnim = isInteractive ? { scale: 0.95 } : {};

  return (
    <motion.span
      className={`inline-flex text-current ${className}`}
      whileHover={hoverAnim}
      whileTap={tapAnim}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      aria-label={ariaLabel}
      aria-hidden={!ariaLabel}
    >
      {children}
    </motion.span>
  );
};
