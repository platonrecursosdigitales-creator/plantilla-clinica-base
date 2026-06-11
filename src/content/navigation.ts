/**
 * navigation.ts
 * Configuración de navegación del sitio.
 */

export interface NavItem {
  label:    string;
  href:     string;
  external?: boolean;
  children?: NavItem[];
}

export const mainNav: NavItem[] = [
  { label: 'Inicio',        href: '/' },
  { label: 'Nosotros',      href: '/nosotros' },
  { label: 'Tratamientos',  href: '/tratamientos' },
  { label: 'Contacto',      href: '/contacto' },
];

export const treatmentsNav: NavItem[] = [
  { label: 'Implantes Dentales',      href: '/tratamientos#implantes' },
  { label: 'Ortodoncia',              href: '/tratamientos#ortodoncia' },
  { label: 'Diseño de Sonrisa',       href: '/tratamientos#diseno-sonrisa' },
  { label: 'Carillas Dentales',       href: '/tratamientos#carillas' },
  { label: 'Blanqueamiento',          href: '/tratamientos#blanqueamiento' },
  { label: 'Endodoncia',              href: '/tratamientos#endodoncia' },
  { label: 'Periodoncia',             href: '/tratamientos#periodoncia' },
  { label: 'Prótesis Bucales',        href: '/tratamientos#protesis' },
  { label: 'Odontopediatría',         href: '/tratamientos#odontopediatria' },
  { label: 'Cirugía Maxilofacial',    href: '/tratamientos#cirugia' },
  { label: 'Resinas de Alta Estética',href: '/tratamientos#resinas' },
];

export const footerNavTreatments: NavItem[] = treatmentsNav.slice(0, 7);

export const footerNavAbout: NavItem[] = [
  { label: 'Nosotros',         href: '/nosotros' },
  { label: 'Contacto',         href: '/contacto' },
  { label: 'Política de Privacidad', href: '/terminos' },
];
