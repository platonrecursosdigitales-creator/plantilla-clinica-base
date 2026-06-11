/**
 * site.config.ts
 * Configuración central del sitio.
 * EDITAR ESTE ARCHIVO antes de producción comercial.
 *
 * @see docs/PERSONALIZACION.md
 */

export const siteConfig = {
  business: {
    name:      'Smile Up Clínica Dental',
    slogan:    'Cambia la historia de tu sonrisa',
    phone:     '999 390 4434',
    whatsapp:  '+52 999 390 4434',
    email:     'c.smileup@gmail.com',
    address:   'Circuito Colonias Núm. 569, Mercedes Barrera',
    city:      'Mérida',
    state:     'Yucatán',
    country:   'México',
    timezone:  'America/Mexico_City',
  },

  brand: {
    logo: {
      src:    '/assets/smile-up-favicon.svg',
      alt:    'Logo de Smile Up',
      width:  200,
      height: 50,
      status: 'temporary_reference_replace_before_production' as const,
    },
    favicon: '/assets/smile-up-favicon.svg',
  },

  seo: {
    title:        'Smile Up | Clínica Dental',
    description:  'Odontología profesional que reduce el miedo y convierte el tratamiento dental en una experiencia amable.',
    canonicalUrl: '',
    ogImage:      '/assets/hero_patient.png',
  },

  social: {
    facebook:  'https://www.facebook.com/Clinica.SmileUp',
    instagram: 'https://www.instagram.com/smileup.clinicadental/',
    youtube:   '',
    tiktok:    'https://www.tiktok.com/@smileup.clinicadental',
    whatsapp:  'https://wa.me/5219993904434',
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
