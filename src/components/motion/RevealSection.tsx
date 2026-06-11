import React from 'react';
import { motion } from 'framer-motion';
import { revealVariants } from '../../config/motion.tokens';

interface RevealSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export const RevealSection: React.FC<RevealSectionProps> = ({ 
  children, 
  className = "",
  delay = 0
}) => {
  return (
    <motion.section
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-10%" }}
      variants={{
        hidden: revealVariants.hidden,
        visible: {
          ...revealVariants.visible,
          transition: {
            ...revealVariants.visible.transition,
            delay: delay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.section>
  );
};
