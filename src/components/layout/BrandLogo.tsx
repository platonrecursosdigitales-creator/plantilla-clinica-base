/**
 * BrandLogo.tsx
 * Logo de Smile Up — texto "SMILE UP" + subtítulo "Clínica Dental"
 * La carita (isotipo) solo se usa en móvil o como icono secundario
 */

interface BrandLogoProps {
  className?: string;
  variant?:   'default' | 'white';
}

export function BrandLogo({ className = '', variant = 'default' }: BrandLogoProps) {
  const isWhite = variant === 'white';

  return (
    <a href="/" className={`inline-flex items-center gap-3 ${className}`} aria-label="Smile Up Clínica Dental">
      {/* Isotipo / ícono de sonrisa — solo accesorio */}
      <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${isWhite ? 'bg-white/20' : 'bg-[#0237F5]'}`}>
        <img
          src="/assets/smile-up-favicon.svg"
          alt=""
          width={22}
          height={22}
          className={isWhite ? 'brightness-0 invert' : ''}
          loading="eager"
        />
      </div>

      {/* Logotipo tipográfico — PRINCIPAL */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-black text-xl tracking-tight uppercase ${isWhite ? 'text-white' : 'text-[#0237F5]'}`}
          style={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: '-0.02em' }}
        >
          Smile Up
        </span>
        <span
          className={`text-[10px] font-medium tracking-[0.15em] uppercase ${isWhite ? 'text-white/70' : 'text-[#0237F5]/70'}`}
          style={{ fontFamily: "'Montserrat', sans-serif" }}
        >
          Clínica Dental
        </span>
      </div>
    </a>
  );
}
