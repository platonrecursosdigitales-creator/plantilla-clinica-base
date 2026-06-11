/**
 * treatments.ts
 * Contenido de tratamientos/servicios.
 * TODO: Reemplazar con tratamientos reales del cliente.
 */

export interface Treatment {
  id:          string;
  slug:        string;
  title:       string;
  description: string;
  image:       string;
  highlight?:  string;
}

export const treatments: Treatment[] = [
  {
    id:          'implantes',
    slug:        'implantologia',
    title:       'Implantes Dentales',
    description: 'Solución permanente para recuperar dientes perdidos con tecnología de punta.',
    image:       '/images/reference/Implantologia.avif',
    highlight:   'Más solicitado',
  },
  {
    id:          'ortodoncia',
    slug:        'ortodoncia',
    title:       'Ortodoncia',
    description: 'Alineadores y brackets para una sonrisa perfectamente alineada.',
    image:       '/images/reference/Ortodoncia.avif',
  },
  {
    id:          'diseno-sonrisa',
    slug:        'diseno-de-sonrisa',
    title:       'Diseño de Sonrisa',
    description: 'Transformación estética integral adaptada a tu rostro y personalidad.',
    image:       '/images/reference/Diseno-de-sonrisa.avif',
  },
  {
    id:          'carillas',
    slug:        'carillas-dentales',
    title:       'Carillas Dentales',
    description: 'Láminas de porcelana ultra-finas que dan una apariencia natural y luminosa.',
    image:       '/images/reference/Carillas-Dentales.avif',
  },
  {
    id:          'blanqueamiento',
    slug:        'blanqueamiento-dental',
    title:       'Blanqueamiento Dental',
    description: 'Resultados visibles desde la primera sesión con técnica profesional.',
    image:       '/images/reference/Blanqueamiento-Dental.avif',
  },
  {
    id:          'endodoncia',
    slug:        'endodoncia',
    title:       'Endodoncia',
    description: 'Tratamiento de conducto sin dolor para salvar dientes dañados.',
    image:       '/images/reference/Endodoncia.avif',
  },
  {
    id:          'periodoncia',
    slug:        'periodoncia',
    title:       'Periodoncia',
    description: 'Cuidado especializado de encías y tejidos de soporte dental.',
    image:       '/images/reference/Periodoncia.avif',
  },
  {
    id:          'protesis',
    slug:        'protesis-bucales',
    title:       'Prótesis Bucales',
    description: 'Rehabilitación oral completa con materiales de alta calidad.',
    image:       '/images/reference/Protesis-Bucales.avif',
  },
  {
    id:          'odontopediatria',
    slug:        'odontopediatria',
    title:       'Odontopediatría',
    description: 'Atención dental especializada para niños en un ambiente cálido y seguro.',
    image:       '/images/reference/Odontopediatria.avif',
  },
  {
    id:          'cirugia',
    slug:        'cirugia-maxilofacial',
    title:       'Cirugía Maxilofacial',
    description: 'Procedimientos quirúrgicos avanzados de cara, boca y cuello.',
    image:       '/images/reference/Cirugia-Maxilofacial.avif',
  },
  {
    id:          'resinas',
    slug:        'resinas-de-alta-estetica',
    title:       'Resinas de Alta Estética',
    description: 'Restauraciones estéticas directas con materiales de última generación.',
    image:       '/images/reference/Resinas-De-Alta-Estetica.avif',
  },
];
