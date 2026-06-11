import { SectionHeading } from '@/components/common/SectionHeading';
import { Button } from '@/components/common/Button';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function About() {
  const scrollRef = useScrollAnimation<HTMLDivElement>();

  return (
    <div ref={scrollRef} className="bg-white min-h-screen py-16 sm:py-24">
      {/* ── PRESENTACIÓN ── */}
      <div className="wrapper mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6 anim-fade-up">
            <SectionHeading
              kicker="Sobre nosotros"
              title="Cuidamos de tu sonrisa y bienestar"
              align="left"
            />
            <p className="text-gray-600 leading-relaxed text-lg">
              Somos un equipo de profesionales apasionados por la odontología estética y restaurativa. Creemos en una odontología humana, sin dolor y respaldada por la mejor tecnología disponible.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Nuestro objetivo es brindarte una experiencia dental diferente, donde te sientas escuchado y en total confianza. Diseñamos planes a tu medida, cuidando cada detalle para lograr resultados funcionales y estéticamente perfectos.
            </p>
            <div className="pt-4">
              <Button as="a" href="/contacto" variant="primary">
                Agendar primera valoración
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6 anim-scale-in anim-delay-200">
            <div className="relative rounded-2xl overflow-hidden shadow-soft">
              <img
                src="/images/reference/video-cover-big.avif"
                alt="Instalaciones de la clínica"
                className="w-full h-auto object-cover"
              />
              <div className="absolute inset-0 bg-brand-primary/10 mix-blend-multiply" />
            </div>
          </div>
        </div>
      </div>

      {/* ── VALORES ── */}
      <div className="bg-brand-surface py-20">
        <div className="wrapper">
          <SectionHeading
            kicker="Nuestros Valores"
            title="Lo que guía nuestro trabajo diario"
            className="mb-16 anim-fade-up"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 space-y-4 anim-fade-up anim-delay-100">
              <span className="text-3xl">🤝</span>
              <h3 className="text-xl font-bold text-brand-text">Honestidad y Confianza</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Te explicamos claramente cada diagnóstico y te ofrecemos tratamientos justos sin costos ocultos.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 space-y-4 anim-fade-up anim-delay-200">
              <span className="text-3xl">🛡️</span>
              <h3 className="text-xl font-bold text-brand-text">Máxima Seguridad</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Seguimos los más estrictos estándares internacionales de higiene, esterilización y bioseguridad.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 space-y-4 anim-fade-up anim-delay-300">
              <span className="text-3xl">🎖️</span>
              <h3 className="text-xl font-bold text-brand-text">Excelencia Clínica</h3>
              <p className="text-sm text-brand-muted leading-relaxed">
                Nuestro personal médico se mantiene en constante capacitación técnica y científica para brindarte lo mejor.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
