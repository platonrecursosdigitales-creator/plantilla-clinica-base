export const siteConfig = {
  // ── BRANDING & SEO ────────────────────────────────────────────
  name: 'Dental Pro Group',
  brandName: 'Dental Pro Group',
  title: 'Clínica dental en Mérida | Atención profesional y cercana',
  description: 'Salud dental profesional en Mérida, Yucatán. Clínica seria, limpia y confiable con tratamientos personalizados.',
  city: 'Mérida',
  state: 'Yucatán',
  neighborhood: 'México Oriente',

  // ── NAVIGATION ────────────────────────────────────────────────
  nav: [
    { label: 'Inicio', href: '#' },
    { label: 'Servicios', href: '#servicios' },
    { label: 'Instalaciones', href: '#instalaciones' },
    { label: 'Promociones', href: '#promociones' },
    { label: 'Contacto', href: '#contacto' }
  ],

  // ── CONTACT ───────────────────────────────────────────────────
  phone: '999 192 32 05',
  phoneDisplay: '999 192 32 05',
  phoneHref: 'tel:+529991923205',
  whatsappUrl: 'https://wa.me/529991923205?text=Hola,%20me%20interesa%20agendar%20una%20cita%20de%20valoraci%C3%B3n.',
  bookingUrl: 'https://calendar.app.google/Q9EyQZrBozYnuttp7',
  address: 'Calle 20 x 21 y 23, Col. México Oriente, Mérida, Yucatán',
  mapsUrl: 'https://goo.gl/maps/dentalprogroup',
  mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.7613157459523!2d-89.60682972384905!3d21.002202780640502!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f56715e93f5312f%3A0xb31661a97adf39fc!2sDental%20Pro%20Group!5e0!3m2!1ses-419!2smx!4v1781244426219!5m2!1ses-419!2smx',

  // ── ASSETS ────────────────────────────────────────────────────
  logo: '/brand/dentalpro-logo.svg',
  images: {
    heroDoctor: '/images/dentalpro-doctora-hero.png',
    recepcion: '/images/dentalpro-recepcion.jpg',
    laser: '/images/dentalpro-laser.jpg',
    consultaDental: '/images/dentalpro-consulta-dental.jpg',
    familia: '/images/dentalpro-clinica-familia.jpg',
  },

  // ── SCHEDULE ──────────────────────────────────────────────────
  schedule: {
    weekdays: 'Lun–Vie 09:00–20:00',
    saturday: 'Sáb 09:00–14:00',
    founded: 2008,
  },

  // ── CTAs ──────────────────────────────────────────────────────
  cta: {
    primary: 'AGENDA UNA CITA',
    whatsapp: 'ESCRÍBENOS POR WHATSAPP',
    call: 'LLÁMANOS AHORA',
    location: 'CÓMO LLEGAR',
  },

  // ── SERVICES ──────────────────────────────────────────────────
  services: [
    {
      id: 'prevencion',
      title: 'Prevención y Limpieza',
      description: 'Cuidado profesional para mantener tu salud bucal impecable y prevenir problemas futuros.',
    },
    {
      id: 'ortodoncia',
      title: 'Ortodoncia',
      description: 'Tratamientos de vanguardia para alinear tu sonrisa de forma segura y efectiva.',
    },
    {
      id: 'endodoncia',
      title: 'Endodoncia',
      description: 'Salvamos tus piezas dentales con tecnología de precisión y mínimo dolor.',
    },
    {
      id: 'implantes',
      title: 'Implantes y Cirugía',
      description: 'Restauración completa y funcional con especialistas quirúrgicos de alto nivel.',
    },
    {
      id: 'estetica',
      title: 'Estética Dental',
      description: 'Diseño de sonrisa y blanqueamiento clínico certificado para resultados naturales.',
    },
    {
      id: 'pediatria',
      title: 'Odontopediatría',
      description: 'Atención especializada, paciente y cálida para la salud dental de los más pequeños.',
    }
  ],

  // ── PROMOTIONS ────────────────────────────────────────────────
  promotions: {
    highlight: 'Tu primera limpieza dental puede aplicar sin costo',
    badge: 'Solo para nuevos pacientes',
    description: 'Queremos conocerte. Agenda tu valoración y conoce nuestro estándar de limpieza y atención profesional.',
    ctaText: 'CONSULTA SI ERES CANDIDATO',
  }
};
