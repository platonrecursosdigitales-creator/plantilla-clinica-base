/**
 * feature-flags.config.ts
 * Flags para activar/desactivar funcionalidades en el frontend.
 */

export const featureFlags = {
  /** Mostrar sección de agenda real (requiere Google Calendar) */
  showCalendar: false,
  /** Mostrar botón de agendar cita real */
  showBooking: false,
  /** Mostrar panel privado de administración */
  showPanel: true,
  /** Mostrar comparador antes/después */
  showBeforeAfter: true,
  /** Mostrar sección de testimonios */
  showTestimonials: true,
  /** Mostrar switch de idioma (multilenguaje futuro) */
  showLanguageSwitcher: false,
  /** Mostrar sección de mapa/sucursales */
  showLocations: true,
  /** Mostrar chat de WhatsApp flotante */
  showWhatsAppFloat: true,
} as const;
