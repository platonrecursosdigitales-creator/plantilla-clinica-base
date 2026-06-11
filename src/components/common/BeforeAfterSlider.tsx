/**
 * BeforeAfterSlider.tsx
 * Componente interactivo para comparar una imagen de "Antes" y "Después" deslizando.
 * Usa las clases de legacy-special.css.
 */

import { useState, useRef, useEffect } from 'react';

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?:  string;
  afterAlt?:   string;
  className?:  string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeAlt = 'Antes',
  afterAlt  = 'Después',
  className = '',
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // Porcentaje (0 - 100)
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = (clientX: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUpGlobal = () => {
      isDragging.current = false;
    };

    window.addEventListener('mouseup', handleMouseUpGlobal);
    window.addEventListener('touchend', handleMouseUpGlobal);

    return () => {
      window.removeEventListener('mouseup', handleMouseUpGlobal);
      window.removeEventListener('touchend', handleMouseUpGlobal);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`ba-slider aspect-[4/3] w-full ${className}`}
      onMouseDown={(e) => {
        e.preventDefault();
        isDragging.current = true;
        handleMove(e.clientX);
      }}
      onTouchStart={(e) => {
        isDragging.current = true;
        handleMove(e.touches[0].clientX);
      }}
      onMouseMove={(e) => handleMouseMove(e.nativeEvent)}
      onTouchMove={(e) => handleTouchMove(e.nativeEvent)}
    >
      {/* Imagen Después (Fondo) */}
      <img
        src={afterImage}
        alt={afterAlt}
        className="ba-slider__img ba-slider__after select-none"
        draggable={false}
      />

      {/* Imagen Antes (Capa Superior con clip-path) */}
      <div
        className="ba-slider__before absolute inset-0 pointer-events-none"
        style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
      >
        <img
          src={beforeImage}
          alt={beforeAlt}
          className="ba-slider__img select-none"
          draggable={false}
        />
      </div>

      {/* Manija deslizadora (Handle) */}
      <div
        className="ba-slider__handle"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="ba-slider__handle-circle">
          <svg
            className="w-5 h-5 text-brand-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={3}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l-3 3m0 0l3 3m-3-3h14m-3-3l3 3m-3 3l3-3" />
          </svg>
        </div>
      </div>

      {/* Etiquetas decorativas */}
      <span className="absolute bottom-4 left-4 z-20 bg-black/60 text-white text-xs font-semibold px-2.5 py-1 rounded shadow-sm">
        Antes
      </span>
      <span className="absolute bottom-4 right-4 z-20 bg-brand-primary/80 text-white text-xs font-semibold px-2.5 py-1 rounded shadow-sm">
        Después
      </span>
    </div>
  );
}
