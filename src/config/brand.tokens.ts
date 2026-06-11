/**
 * brand.tokens.ts
 * Tokens de diseño de marca.
 * STATUS: temporary_reference_palette_replace_before_production
 *
 * Paleta extraída del sitio laclinicadental.org (auditoría 2026-06-11).
 * Reemplazar antes de entregar a cliente.
 *
 * @see src/styles/variables.css — Variables CSS equivalentes
 * @see tailwind.config.ts — Extensión de Tailwind
 */

export const brandTokens = {
  status: 'temporary_reference_palette_replace_before_production' as const,

  colors: {
    /** Azul principal del tema original */
    primary:    '#1e3a5f',
    /** Azul medio */
    secondary:  '#2b5fa5',
    /** Azul claro / acento */
    accent:     '#8bbdec',
    /** Blanco de fondo */
    background: '#ffffff',
    /** Superficie suave */
    surface:    '#f4f8fd',
    /** Texto principal */
    text:       '#1a1a2e',
    /** Texto secundario */
    muted:      '#6b7280',
    /** WhatsApp verde */
    green:      '#25d366',
    /** Acento magenta (CTAs) */
    highlight:  '#e14bec',
  },

  typography: {
    fontHeading: "'Inter', system-ui, sans-serif",
    fontBody:    "'Inter', system-ui, sans-serif",
    /** Fuentes disponibles localmente en public/fonts/ */
    weights: {
      light:    300,
      regular:  400,
      medium:   500,
      semibold: 600,
      bold:     700,
    },
  },

  spacing: {
    wrapperMax: '1280px',
    sectionPad: 'clamp(3rem, 8vw, 7rem)',
  },

  radii: {
    sm:   '0.75rem',
    md:   '1.25rem',
    lg:   '2rem',
    full: '999px',
  },

  shadows: {
    soft:   '0 20px 60px rgb(0 0 0 / 0.08)',
    medium: '0 10px 30px rgb(0 0 0 / 0.12)',
    card:   '0 4px 20px rgb(30 58 95 / 0.10)',
  },

  durations: {
    fast:   '180ms',
    normal: '350ms',
    slow:   '700ms',
  },
} as const;
