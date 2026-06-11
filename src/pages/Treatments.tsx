import { treatments } from '@/content/treatments';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Button } from '@/components/common/Button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function Treatments() {
  const scrollRef = useScrollAnimation<HTMLDivElement>();

  return (
    <div ref={scrollRef} className="bg-brand-surface min-h-screen py-16 sm:py-24">
      <div className="wrapper">
        <SectionHeading
          kicker="Nuestros Servicios"
          title="Tratamientos odontológicos integrales"
          subtitle="Ofrecemos soluciones personalizadas para la salud y estética de tu sonrisa, con la más alta calidad y calidez profesional."
          className="mb-16 anim-fade-up"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment, idx) => (
            <div
              key={treatment.id}
              id={treatment.id}
              className={`bg-white rounded-2xl overflow-hidden shadow-card border border-gray-100 hover-lift anim-fade-up anim-delay-${(idx % 3 + 1) * 100}`}
            >
              {/* Imagen */}
              <div className="h-56 relative overflow-hidden">
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                />
                {treatment.highlight && (
                  <span className="absolute top-4 right-4 bg-brand-primary text-white text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    {treatment.highlight}
                  </span>
                )}
              </div>

              {/* Contenido */}
              <div className="p-8 space-y-4">
                <h3 className="text-2xl font-bold text-brand-text">
                  {treatment.title}
                </h3>
                <p className="text-sm text-brand-muted leading-relaxed">
                  {treatment.description}
                </p>
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs font-semibold text-brand-secondary">
                    Valoración personalizada
                  </span>
                  <Button as="a" href="/contacto" variant="ghost" size="sm">
                    Agendar cita
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
