/**
 * faq.ts
 * Preguntas frecuentes. TODO: Ajustar con preguntas reales del cliente.
 */

export interface FaqItem {
  id:       string;
  question: string;
  answer:   string;
}

export const faqItems: FaqItem[] = [
  {
    id: 'q1',
    question: '¿Cuánto tiempo dura un implante dental?',
    answer: 'Con el cuidado adecuado, un implante dental puede durar toda la vida. La clave está en mantener buena higiene oral, visitas periódicas y evitar hábitos como el tabaco.',
  },
  {
    id: 'q2',
    question: '¿El proceso de implantes es doloroso?',
    answer: 'El procedimiento se realiza con anestesia local, por lo que no sentirás dolor durante la cirugía. Las molestias post-operatorias son manejables con medicación y suelen desaparecer en pocos días.',
  },
  {
    id: 'q3',
    question: '¿Cuántas citas necesito para un diseño de sonrisa?',
    answer: 'Depende del tratamiento. Un diseño de sonrisa básico puede requerir entre 2 y 4 citas. En la primera valoración te daremos un plan de tratamiento detallado con tiempos específicos.',
  },
  {
    id: 'q4',
    question: '¿Aceptan financiamiento o pagos a meses?',
    answer: 'Sí, contamos con planes de financiamiento flexibles para que puedas comenzar tu tratamiento sin demora. Consúltanos en tu primera visita para ver las opciones disponibles.',
  },
  {
    id: 'q5',
    question: '¿Cuánto tiempo dura el blanqueamiento dental?',
    answer: 'Los resultados del blanqueamiento profesional duran entre 1 y 3 años dependiendo de tus hábitos alimenticios y de higiene. Te recomendamos retoques anuales para mantener el resultado.',
  },
  {
    id: 'q6',
    question: '¿Desde qué edad pueden atenderse los niños?',
    answer: 'Nuestro servicio de odontopediatría atiende desde los 2 años de edad. Recomendamos la primera visita cuando erupcionen los primeros dientes temporales.',
  },
];
