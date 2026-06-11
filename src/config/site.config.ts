/**
 * site.config.ts
 * Configuración central del sitio.
 * EDITAR ESTE ARCHIVO antes de producción comercial.
 *
 * @see docs/PERSONALIZACION.md
 */

export const siteConfig = {
  business: {
    /** TODO: reemplazar con nombre real del cliente */
    name:      'Nombre de la Clínica',
    slogan:    'Atención profesional para tu sonrisa',

    /** TODO: reemplazar con datos reales del cliente */
    phone:     '',
    whatsapp:  '',
    email:     '',
    address:   '',
    city:      '',
    state:     '',
    country:   'México',
    timezone:  'America/Mexico_City',
  },

  brand: {
    logo: {
      /** TEMPORARY_REFERENCE_LOGO — reemplazar antes de producción */
      src:    '/brand/logo-reference-original.svg',
      alt:    'Logo de la clínica dental',
      width:  200,
      height: 50,
      status: 'temporary_reference_replace_before_production' as const,
    },
    favicon: '/favicon.png',
  },

  seo: {
    /** TODO: actualizar con nombre y descripción reales del cliente */
    title:        'Clínica Dental | Atención Profesional',
    description:  'Plantilla profesional para clínica dental. Atención especializada, tecnología avanzada y resultados excepcionales.',
    canonicalUrl: '',
    ogImage:      '/images/reference/hero-image-after.webp',
  },

  social: {
    /** TODO: reemplazar con redes reales del cliente */
    facebook:  '',
    instagram: '',
    youtube:   '',
    tiktok:    '',
    whatsapp:  '',
  },

  /** Rutas de navegación */
  routes: {
    home:           '/',
    about:          '/nosotros',
    treatments:     '/tratamientos',
    contact:        '/contacto',
    panel:          '/panel',
    panelCallback:  '/panel/callback',
    panelDashboard: '/panel/dashboard',
    panelDenied:    '/panel/acceso-denegado',
  },
} as const;
