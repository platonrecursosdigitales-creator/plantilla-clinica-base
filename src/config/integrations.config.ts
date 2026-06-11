/**
 * integrations.config.ts
 * Configuración de analítica y marketing.
 *
 * LIMPIEZA CONFIRMADA: Se eliminaron todos los IDs originales del sitio:
 *  - GTM-KDRBF95Z (Google Tag Manager original)    → ELIMINADO
 *  - GTM-52M2VB42 (Google Tag Manager original)    → ELIMINADO
 *  - G-0TTWX5716E (Google Analytics original)      → ELIMINADO
 *  - AW-478758088 (Google Ads original)             → ELIMINADO
 *  - O5FdKJMdGmqNYbxMhO3O2Q (Ahrefs)              → ELIMINADO
 *  - Token Cloudflare beacon                        → ELIMINADO
 *  - Tawk.to script                                 → ELIMINADO
 *  - Trustindex loader                              → ELIMINADO
 *  - reCAPTCHA 6LezATEsAAAAANRMCOjOZIv7K9c...      → ELIMINADO
 *
 * Para activar analítica nueva, rellena los IDs del cliente en .env
 * y cambia enabled: true SOLO después de obtener consentimiento.
 *
 * @see docs/ANALITICA.md
 */

export const integrationsConfig = {
  environment: (import.meta.env.MODE ?? 'development') as 'development' | 'production',

  consent: {
    /** Activar cuando se implemente banner de consentimiento */
    enabled:   false,
    analytics: false,
    marketing: false,
  },

  googleTagManager: {
    /** NO usar IDs del sitio original. Solo IDs nuevos del cliente. */
    enabled:     false,
    containerId: import.meta.env.VITE_GTM_CONTAINER_ID ?? '',
  },

  googleAnalytics: {
    /** Solo activar si GTM no está activo (evitar duplicación) */
    enabled:       false,
    measurementId: import.meta.env.VITE_GA_MEASUREMENT_ID ?? '',
  },

  googleAds: {
    enabled:      false,
    conversionId: import.meta.env.VITE_GOOGLE_ADS_ID ?? '',
    conversionLabels: {
      lead:        '',
      whatsapp:    '',
      appointment: '',
    },
  },

  metaPixel: {
    enabled: false,
    pixelId: '',
  },

  tiktokPixel: {
    enabled: false,
    pixelId: '',
  },
} as const;

/**
 * Eventos preparados (no se envían si analytics está desactivado):
 *
 * page_view | lead_start | lead_submit | whatsapp_click | phone_click |
 * email_click | appointment_start | appointment_complete |
 * treatment_view | doctor_view | location_view
 */
export type AnalyticsEvent =
  | 'page_view'
  | 'lead_start'
  | 'lead_submit'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'appointment_start'
  | 'appointment_complete'
  | 'treatment_view'
  | 'doctor_view'
  | 'location_view';
