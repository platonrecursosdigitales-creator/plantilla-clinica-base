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
    name:      'Aldo Galicia',
    location:  'Mérida, Yucatán',
    treatment: 'Valoración inicial',
    text:      'Mi experiencia con la Dra. Marjorie ha sido excepcional. Desde el primer momento recibí un trato amable, me explicó todo muy claro y resolvió todas mis dudas. El consultorio está impecable y se nota que utilizan tecnología moderna.',
    rating:    5,
  }
];
