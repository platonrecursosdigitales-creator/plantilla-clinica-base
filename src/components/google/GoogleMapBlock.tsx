import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AnimatedIcon } from '../motion/AnimatedIcon';

interface GoogleMapBlockProps {
  apiKey?: string;
  address?: string;
  embedUrl?: string;
}

export const GoogleMapBlock: React.FC<GoogleMapBlockProps> = ({ 
  address = "Dirección no configurada",
  embedUrl
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Intersection observer could be used here to load on viewport enter, 
  // but for maximum performance we use interaction-based loading or simple state for this example.
  
  const handleActivation = () => {
    setHasInteracted(true);
  };

  return (
    <div className="w-full max-w-4xl mx-auto my-8 bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
      <div className="relative h-[400px] w-full bg-stone-50 flex items-center justify-center">
        <AnimatePresence mode="wait">
          {!hasInteracted ? (
            <motion.div
              key="skeleton"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center text-stone-500 p-6 text-center"
            >
              <AnimatedIcon className="text-emerald-600 mb-4">
                <MapPinIcon className="w-10 h-10" />
              </AnimatedIcon>
              <h3 className="text-lg font-medium text-stone-800 mb-2">Ubicación de la clínica</h3>
              <p className="text-sm text-stone-500 mb-6 max-w-sm">{address}</p>
              <button 
                onClick={handleActivation}
                className="bg-stone-900 text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-stone-800 transition-colors"
              >
                Cargar mapa interactivo
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="map"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full"
            >
              {!embedUrl ? (
                <div className="w-full h-full flex items-center justify-center bg-stone-100 text-stone-500">
                  <p>Mapa no configurado. Falta URL de Embed o API Key.</p>
                </div>
              ) : (
                <iframe
                  src={embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  onLoad={() => setIsLoaded(true)}
                  className={`transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
                ></iframe>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

const MapPinIcon = ({ className }: { className?: string }) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);
