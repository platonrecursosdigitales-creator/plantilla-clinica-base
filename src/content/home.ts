/**
 * home.ts
 * Contenido de la página principal.
 * TODO: Reemplazar textos con contenido real del cliente.
 */

export const homeContent = {
  hero: {
    kicker:      '✦ Especialistas en tu sonrisa',
    title:       'Tu mejor sonrisa está aquí',
    titleHighlight: 'Cuida tu salud dental',
    subtitle:    'Atención especializada con tecnología avanzada. Agenda tu consulta hoy y descubre por qué somos la clínica de confianza.',
    ctaPrimary:  { label: 'Agendar cita',   href: '#contacto' },
    ctaSecondary:{ label: 'Ver tratamientos', href: '/tratamientos' },
    badge:       {
      stat1: { value: '10+', label: 'Años de experiencia' },
      stat2: { value: '5,000+', label: 'Pacientes satisfechos' },
      stat3: { value: '98%', label: 'Satisfacción' },
    },
  },

  benefits: {
    kicker: 'Nuestro compromiso',
    title:  '¿Por qué elegirnos?',
    items: [
      {
        icon:  '/icons/tooth-blue.svg',
        title: 'Tecnología avanzada',
        desc:  'Equipos de última generación para diagnóstico y tratamiento precisos.',
      },
      {
        icon:  '/icons/calendar-icon.svg',
        title: 'Atención personalizada',
        desc:  'Planes de tratamiento individuales según tus necesidades y presupuesto.',
      },
      {
        icon:  '/icons/white-check-icon.svg',
        title: 'Especialistas certificados',
        desc:  'Equipo de odontólogos con formación de posgrado y experiencia comprobada.',
      },
      {
        icon:  '/icons/list-check-blue-circle.svg',
        title: 'Garantía de resultados',
        desc:  'Respaldamos nuestros tratamientos con seguimiento y garantía de satisfacción.',
      },
    ],
  },

  cta: {
    title:    '¿Listo para transformar tu sonrisa?',
    subtitle: 'Agenda tu consulta de diagnóstico hoy. Primera valoración con presupuesto personalizado.',
    primary:  { label: 'Agendar por WhatsApp', href: '#' },
    secondary:{ label: 'Llamar ahora',          href: '#' },
  },
} as const;
