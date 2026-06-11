/**
 * testimonials.ts
 * Testimonios de ejemplo. TODO: Reemplazar con testimonios reales.
 * NOTA: No usar testimonios reales del sitio original.
 */

export interface Testimonial {
  id:        string;
  name:      string;
  location?: string;
  treatment: string;
  text:      string;
  rating:    1 | 2 | 3 | 4 | 5;
  avatar?:   string;
}

export const testimonials: Testimonial[] = [
  {
    id:        't1',
    name:      'María García',
    location:  'Ciudad de México',
    treatment: 'Implantes Dentales',
    text:      'Excelente atención desde el primer momento. El tratamiento fue muy profesional y los resultados superaron mis expectativas. Totalmente recomendado.',
    rating:    5,
  },
  {
    id:        't2',
    name:      'Carlos Rodríguez',
    location:  'Monterrey',
    treatment: 'Diseño de Sonrisa',
    text:      'Quedé muy satisfecho con mi diseño de sonrisa. El equipo fue muy amable y me explicaron cada paso del proceso. El resultado es increíble.',
    rating:    5,
  },
  {
    id:        't3',
    name:      'Ana Martínez',
    location:  'Guadalajara',
    treatment: 'Ortodoncia con Alineadores',
    text:      'Llevé el tratamiento de ortodoncia con alineadores y fue una experiencia muy cómoda. En menos tiempo del esperado logré los resultados que quería.',
    rating:    5,
  },
  {
    id:        't4',
    name:      'Roberto López',
    treatment: 'Blanqueamiento Dental',
    text:      'El blanqueamiento fue rápido, sin dolor y el resultado fue notablemente mejor. El equipo es muy profesional y atento.',
    rating:    5,
  },
  {
    id:        't5',
    name:      'Laura Sánchez',
    location:  'CDMX',
    treatment: 'Carillas de Porcelana',
    text:      'Mis carillas de porcelana cambiaron por completo mi sonrisa. El proceso fue más sencillo de lo que esperaba y el resultado natural es perfecto.',
    rating:    5,
  },
];
