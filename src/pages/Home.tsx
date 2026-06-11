import { homeContent } from '@/content/home';
import { testimonials } from '@/content/testimonials';
import { siteConfig } from '@/config/site.config';
import { Button } from '@/components/common/Button';
import { SectionHeading } from '@/components/common/SectionHeading';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function Home() {
  const scrollRef = useScrollAnimation<HTMLDivElement>();

  const { hero, cta } = homeContent;

  return (
    <div ref={scrollRef} className="overflow-hidden bg-white">
      {/* ── HERO SECTION ── */}
      <section className="relative pt-20 pb-40 md:pt-32 md:pb-52 overflow-hidden bg-gradient-to-br from-[#f8fbff] to-[#e6f0ff]">
        <div className="wrapper relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 anim-fade-up">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#1e293b] leading-tight">
              La Clínica Dental en CDMX: <br/>
              <span className="text-brand-primary">Tratamientos Dentales Integrales</span>
            </h1>
            <p className="text-lg text-brand-muted leading-relaxed max-w-xl hidden md:block">
              {hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row gap-6 pt-4 items-center sm:items-start">
              <Button as="a" href={hero.ctaPrimary.href} className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-full px-8 py-4 text-lg font-bold shadow-lg shadow-blue-500/30 transition-transform hover:scale-105">
                ¡Agenda tu cita ya!
              </Button>
              <div className="flex flex-col items-center sm:items-start">
                <span className="text-sm text-gray-500 mb-1">¿Dudas?</span>
                <a href={`tel:${siteConfig.business.phone}`} className="text-xl font-bold text-brand-primary hover:underline flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"></path></svg>
                  ¡Llámanos!
                </a>
              </div>
            </div>

            {/* Reseñas */}
            <div className="flex items-center gap-4 pt-8">
              <span className="font-bold text-[#1e293b]">Reseñas</span>
              <div className="flex text-yellow-400 text-xl">
                ★★★★★
              </div>
              <div className="flex gap-3 items-center ml-4 border-l border-gray-300 pl-4">
                {/* Google Icon */}
                <svg className="w-6 h-6" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                {/* Facebook Icon */}
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="#1877F2" xmlns="http://www.w3.org/2000/svg">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
            </div>
          </div>

          <div className="lg:absolute lg:top-0 lg:right-0 lg:w-1/2 lg:h-full hidden lg:block overflow-hidden">
            <img src="/images/reference/principal-bg.webp" alt="Dentista apuntando" className="object-cover w-full h-full object-center" />
          </div>
        </div>
      </section>

      {/* ── BENEFITS SECTION (Floating Cards) ── */}
      <section className="relative z-20 -mt-24 pb-16">
        <div className="wrapper">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-[#eef5fc] p-6 rounded-2xl shadow-sm border border-white hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-4 text-brand-primary shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path></svg>
              </div>
              <h3 className="text-lg font-bold text-[#1e293b]">Odontología de Avanzada</h3>
            </div>
            
            <div className="bg-[#eef5fc] p-6 rounded-2xl shadow-sm border border-white hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-4 text-brand-primary shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"></path></svg>
              </div>
              <h3 className="text-lg font-bold text-[#1e293b]">Equipos de Alta Tecnología</h3>
            </div>

            <div className="bg-[#eef5fc] p-6 rounded-2xl shadow-sm border border-white hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-4 text-brand-primary shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              </div>
              <h3 className="text-lg font-bold text-[#1e293b]">Equipo Amigable</h3>
            </div>

            <div className="bg-[#eef5fc] p-6 rounded-2xl shadow-sm border border-white hover:-translate-y-2 transition-transform duration-300">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center mb-4 text-brand-primary shadow-sm">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
              </div>
              <h3 className="text-lg font-bold text-[#1e293b]">Oficinas Confortables</h3>
            </div>
          </div>
        </div>
      </section>

      {/* ── TREATMENTS CIRCULAR SECTION ── */}
      <section className="bg-gray-900 py-20 relative overflow-hidden">
        <div className="wrapper relative z-10">
          <SectionHeading
            title="Nuestros Tratamientos"
            kicker="Especialidades"
            className="mb-12"
            titleClassName="text-white"
          />
          <div className="relative max-w-4xl mx-auto h-[600px] flex items-center justify-center mt-10 hidden md:flex">
            {/* Center Image */}
            <div className="w-80 h-80 rounded-full bg-gray-800 z-10 flex items-center justify-center overflow-hidden border-4 border-gray-700 shadow-2xl">
              <img src="/images/reference/principal-bg.webp" alt="Tratamientos" className="object-cover w-full h-full scale-110" />
            </div>

            {/* Circular Items */}
            {[
              { title: "Resinas de Alta Estética", pos: "top-10 left-1/4 -translate-x-1/2" },
              { title: "Blanqueamiento Dental", pos: "top-10 right-1/4 translate-x-1/2" },
              { title: "Carillas Dentales", pos: "top-1/3 left-0" },
              { title: "Diseño de sonrisa", pos: "top-1/3 right-0" },
              { title: "Cirugía Maxilofacial", pos: "bottom-1/3 left-0" },
              { title: "Ortodoncia", pos: "bottom-1/3 right-0" },
              { title: "Periodoncia", pos: "bottom-10 left-1/4 -translate-x-1/2" },
              { title: "Prótesis Bucales", pos: "bottom-10 right-1/4 translate-x-1/2" }
            ].map((item, idx) => (
              <div key={idx} className={`absolute ${item.pos} flex items-center gap-3 bg-gray-800/80 backdrop-blur-sm px-4 py-2 rounded-full border border-gray-700 hover:border-brand-primary transition-colors cursor-pointer group`}>
                <div className="w-8 h-8 rounded-full bg-black flex items-center justify-center group-hover:bg-brand-primary transition-colors">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                </div>
                <span className="text-white font-medium text-sm">{item.title}</span>
              </div>
            ))}
          </div>

          {/* Mobile version for treatments */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
             {[
              "Resinas de Alta Estética", "Blanqueamiento Dental", "Carillas Dentales", 
              "Diseño de sonrisa", "Cirugía Maxilofacial", "Ortodoncia", 
              "Periodoncia", "Prótesis Bucales"
            ].map((title, idx) => (
              <div key={idx} className="flex items-center gap-4 bg-gray-800 p-4 rounded-xl border border-gray-700">
                <div className="w-10 h-10 rounded-full bg-black flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"></path></svg>
                </div>
                <span className="text-white font-medium">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── ACERCA DE NUESTRA CLÍNICA ── */}
      <section className="py-20 bg-white">
        <div className="wrapper grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1e293b]">Acerca de Nuestra Clínica</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Somos un equipo de especialistas comprometidos con tu salud dental. Utilizamos la tecnología más avanzada en un ambiente cálido y confortable para garantizar la mejor experiencia en cada visita.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              Nuestro objetivo es brindarte tratamientos integrales personalizados, enfocados en restaurar y mantener tu sonrisa con los más altos estándares de calidad.
            </p>
            <Button as="a" href={hero.ctaPrimary.href} className="bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700 text-white rounded-full px-8 py-3 font-bold mt-4 inline-block">
              ¡Agenda tu cita ya!
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 h-[500px]">
             {/* Collage placeholders */}
             <div className="flex flex-col gap-4 h-full">
                <div className="bg-gray-200 rounded-2xl flex-1 overflow-hidden">
                  <img src="/images/reference/Carillas-Dentales.avif" alt="Clínica" className="w-full h-full object-cover" />
                </div>
                <div className="bg-gray-200 rounded-2xl flex-[0.7] overflow-hidden">
                  <img src="/images/reference/Odontopediatria.avif" alt="Clínica" className="w-full h-full object-cover" />
                </div>
             </div>
             <div className="flex flex-col gap-4 h-full pt-8">
                <div className="bg-gray-200 rounded-2xl flex-[0.7] overflow-hidden">
                  <img src="/images/reference/Ortodoncia.avif" alt="Clínica" className="w-full h-full object-cover" />
                </div>
                <div className="bg-gray-200 rounded-2xl flex-1 overflow-hidden">
                  <img src="/images/reference/Resinas-De-Alta-Estetica.avif" alt="Clínica" className="w-full h-full object-cover" />
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 bg-brand-surface">
        <div className="wrapper">
          <SectionHeading
            kicker="Opiniones"
            title="Pacientes felices, sonrisas sanas"
            className="mb-14 anim-fade-up text-center"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.slice(0, 3).map((testimonial, idx) => (
              <div
                key={testimonial.id}
                className={`bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between anim-fade-up anim-delay-${(idx + 1) * 100}`}
              >
                <div>
                  <div className="flex gap-1 mb-5">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <span key={i} className="text-yellow-400 text-lg">★</span>
                    ))}
                  </div>
                  <p className="text-gray-600 italic leading-relaxed mb-6">
                    "{testimonial.text}"
                  </p>
                </div>
                <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-[#1e293b] text-sm">{testimonial.name}</h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CALL TO ACTION (CTA) ── */}
      <section className="py-20 bg-brand-primary text-white relative overflow-hidden" id="contacto">
        <div className="absolute inset-0 bg-cover bg-center mix-blend-multiply opacity-20" style={{ backgroundImage: 'url(/images/reference/footer-bg.webp)' }} />
        <div className="wrapper relative z-10 text-center max-w-3xl space-y-6 mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
            {cta.title}
          </h2>
          <p className="text-lg text-white/80 max-w-xl mx-auto leading-relaxed">
            {cta.subtitle}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            {siteConfig.business.whatsapp && (
              <Button
                as="a"
                href={`https://wa.me/${siteConfig.business.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
                glow
              >
                {cta.primary.label}
              </Button>
            )}
            {siteConfig.business.phone && (
              <Button as="a" href={`tel:${siteConfig.business.phone}`} className="bg-white text-brand-primary hover:bg-gray-50" size="lg">
                {cta.secondary.label}
              </Button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
