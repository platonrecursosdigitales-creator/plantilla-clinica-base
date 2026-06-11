/**
 * BrandLogo.tsx
 * Logo centralizado. Usa logo temporal de referencia.
 * TEMPORARY_REFERENCE_LOGO — reemplazar antes de producción.
 */

import { siteConfig } from '@/config/site.config';

interface BrandLogoProps {
  className?: string;
  variant?:   'default' | 'white';
}

export function BrandLogo({ className = '', variant = 'default' }: BrandLogoProps) {
  const { logo } = siteConfig.brand;

  return (
    <a href="/" className={`inline-flex items-center ${className}`} aria-label={logo.alt}>
      <img
        src={logo.src}
        alt={logo.alt}
        width={logo.width}
        height={logo.height}
        className={`h-10 w-auto object-contain ${variant === 'white' ? 'brightness-0 invert' : ''}`}
        loading="eager"
      />
    </a>
  );
}
