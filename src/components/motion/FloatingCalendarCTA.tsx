import React, { useEffect, useState } from 'react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';
import { calendarSpring } from '../../config/motion.tokens';
import '../../styles/animations.css';

interface FloatingCalendarCTAProps {
  label?: string;
  onClick?: () => void;
  isBackendOff?: boolean;
}

export const FloatingCalendarCTA: React.FC<FloatingCalendarCTAProps> = ({ 
  label = "Agendar cita",
  onClick,
  isBackendOff = true
}) => {
  const { scrollY } = useScroll();
  const [isFloating, setIsFloating] = useState(false);

  // Consider it floating after 200px of scroll (approx 35-45% of hero depending on screen)
  useEffect(() => {
    return scrollY.on("change", (latest) => {
      if (latest > 200 && !isFloating) {
        setIsFloating(true);
      } else if (latest <= 200 && isFloating) {
        setIsFloating(false);
      }
    });
  }, [scrollY, isFloating]);

  const handleClick = () => {
    if (isBackendOff) {
      alert("Agenda no configurada");
      return;
    }
    onClick?.();
  };

  return (
    <div className="relative">
      <AnimatePresence>
        {!isFloating && (
          <motion.button
            layoutId="calendar-cta"
            initial={{ scale: 0.86, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.86, opacity: 0 }}
            transition={calendarSpring}
            onClick={handleClick}
            className="flex items-center gap-2 bg-emerald-700 text-white px-6 py-3 rounded-full font-medium hover:bg-emerald-800 transition-colors"
          >
            <CalendarIcon className="w-5 h-5" />
            {label}
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isFloating && (
          <motion.button
            layoutId="calendar-cta"
            initial={false}
            transition={calendarSpring}
            onClick={handleClick}
            className="floating-calendar-cta flex items-center justify-center bg-emerald-700 text-white w-14 h-14 rounded-full shadow-lg hover:bg-emerald-800 focus:outline-none focus:ring-4 focus:ring-emerald-700/30"
            aria-label={label}
          >
            <CalendarIcon className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

// Simple Calendar SVG
const CalendarIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
    <line x1="16" y1="2" x2="16" y2="6"></line>
    <line x1="8" y1="2" x2="8" y2="6"></line>
    <line x1="3" y1="10" x2="21" y2="10"></line>
  </svg>
);
