/**
 * backend.config.ts
 * Configuración del backend (Supabase, Auth, Google Calendar, Booking).
 *
 * Por defecto todo está DESACTIVADO (enabled: false).
 * Cuando enabled es false, ningún servicio hace fetch ni llama APIs.
 *
 * @see docs/SUPABASE.md
 * @see docs/GOOGLE-CALENDAR.md
 */

export const backendConfig = {
  environment: (import.meta.env.MODE ?? 'development') as 'development' | 'production',

  supabase: {
    /**
     * Cambiar a true solo cuando tengas:
     *  - Proyecto Supabase creado
     *  - VITE_SUPABASE_URL en .env
     *  - VITE_SUPABASE_ANON_KEY en .env
     *  - Migraciones aplicadas (ver supabase/migrations/)
     */
    enabled:        false,
    url:            import.meta.env.VITE_SUPABASE_URL  ?? '',
    publishableKey: import.meta.env.VITE_SUPABASE_ANON_KEY ?? '',
  },

  auth: {
    /**
     * Cambiar a true cuando Supabase esté configurado y
     * VITE_GOOGLE_CLIENT_ID esté en .env
     */
    enabled:      false,
    provider:     'google' as const,
    redirectUrl:  '',
    panelUrl:     '/panel',
    dashboardUrl: '/panel/dashboard',
  },

  googleCalendar: {
    /**
     * Cambiar a true cuando las Edge Functions estén desplegadas
     * y el proyecto de Google Cloud tenga credenciales OAuth reales.
     * @see supabase/functions/
     * @see docs/GOOGLE-CALENDAR.md
     */
    enabled:            false,
    timezone:           'America/Mexico_City',
    calendarNamePrefix: 'Citas — ',
  },

  booking: {
    /**
     * Cambiar a true cuando googleCalendar.enabled sea true
     * y el flujo completo esté probado.
     */
    enabled: false,
  },
} as const;
