import { siteConfig } from '@/config/site.config';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';
import { Hero } from '@/components/layout/Hero';
import { useState, useRef, useEffect } from 'react';
import { MapPin, Phone, Mail, CalendarCheck, ShieldCheck, HeartPulse, Activity, CheckCircle2, ChevronRight, ChevronLeft, ArrowRight } from 'lucide-react';

/* ── Componente Before/After interactivo ─────────────────────────────── */
function BeforeAfterSlider({ before, after, alt, title, desc }: { before: string; after: string; alt: string; title: string; desc: string }) {
  const [pos, setPos] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePos = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = Math.min(Math.max(((clientX - rect.left) / rect.width) * 100, 2), 98);
    setPos(pct);
  };

  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      updatePos(clientX);
    };
    const onUp = () => { dragging.current = false; };
    window.addEventListener('mousemove', onMove);
    window.addEventListener('touchmove', onMove);
    window.addEventListener('mouseup', onUp);
    window.addEventListener('touchend', onUp);
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchend', onUp);
    };
  }, []);

  // Efecto global para inyectar el script de TikTok en la página principal
  useEffect(() => {
    // Solo inyectar si no existe ya
    if (!document.getElementById('tiktok-embed-script')) {
      const script = document.createElement('script');
      script.id = 'tiktok-embed-script';
      script.src = 'https://www.tiktok.com/embed.js';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="flex flex-col gap-6">
      <div
        ref={containerRef}
        className="relative w-full aspect-[4/3] rounded-3xl overflow-hidden cursor-ew-resize select-none shadow-2xl border-2 border-[#0237F5]/10"
        onMouseDown={e => { dragging.current = true; updatePos(e.clientX); }}
        onTouchStart={e => { dragging.current = true; updatePos(e.touches[0].clientX); }}
      >
        {/* AFTER (full width, bottom) */}
        <img src={after} alt={`${alt} - Después`} className="absolute inset-0 w-full h-full object-cover object-center" draggable="false" />

        {/* BEFORE (clipped by pos) */}
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
          <img src={before} alt={`${alt} - Antes`} className="absolute inset-0 w-full h-full object-cover object-center" style={{ width: containerRef.current?.offsetWidth ? `${containerRef.current.offsetWidth}px` : '100%', maxWidth: 'none' }} draggable="false" />
        </div>

        {/* Línea divisoria */}
        <div className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(0,0,0,0.3)]" style={{ left: `${pos}%` }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-2xl flex items-center justify-center cursor-ew-resize border-4 border-[#0237F5]">
            <div className="flex gap-1 text-[#0237F5]">
              <ChevronLeft className="w-5 h-5 -mr-2" strokeWidth={3} />
              <ChevronRight className="w-5 h-5 -ml-2" strokeWidth={3} />
            </div>
          </div>
        </div>

        {/* Labels */}
        <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider">Antes</div>
        <div className="absolute top-4 right-4 bg-[#0237F5] text-white text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-wider shadow-lg">Después</div>
      </div>
      <div className="text-center px-4">
        <h4 className="font-bold text-[#0B2540] text-xl mb-2">{title}</h4>
        <p className="text-gray-600 text-sm">{desc}</p>
      </div>
    </div>
  );
}

/* ── Página principal ─────────────────────────────────────────────────── */
export function Home() {
  const scrollRef = useScrollAnimation<HTMLDivElement>();

  const waNum = siteConfig.business.whatsapp.replace(/\s+/g, '').replace('+', '');
  const waUrl = `https://wa.me/${waNum}?text=Hola%2C%20me%20gustar%C3%ADa%20agendar%20una%20valoraci%C3%B3n%20en%20Smile%20Up`;

  const treatments = [
    { icon: <ShieldCheck />, title: 'Ortodoncia Especializada', desc: 'Alineación perfecta con tecnología de vanguardia y brackets estéticos.' },
    { icon: <Activity />, title: 'Diseño de Sonrisa', desc: 'Planificación digital 100% personalizada para resultados armónicos.' },
    { icon: <CheckCircle2 />, title: 'Carillas Dentales', desc: 'Restauraciones de porcelana ultrarresistentes y naturales.' },
    { icon: <HeartPulse />, title: 'Odontopediatría', desc: 'Cuidamos tu sonrisa desde el primer día con atención especializada.' },
  ];

  return (
    <div ref={scrollRef} className="overflow-hidden bg-white">

      {/* ── 1. HERO ────────────────────────────────────── */}
      <Hero />

      {/* ── 2. BENEFICIOS Y COPY MÉDICO ────────────────── */}
      <section className="relative z-20 bg-white pb-20 pt-16">
        <div className="wrapper">
          <div className="max-w-4xl mx-auto text-center mb-16 space-y-6">
            <h2 className="text-3xl md:text-4xl font-black text-[#0B2540] leading-tight" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Cuidamos tu sonrisa desde el primer día
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              Con atención personalizada, seguimiento profesional y todo lo que necesitas para sentirte bien cada vez que sonríes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <ShieldCheck size={32} />, title: 'Seguridad Médica', desc: 'Protocolos de esterilización de nivel hospitalario.' },
              { icon: <Activity size={32} />, title: 'Alta Tecnología', desc: 'Equipos digitales para diagnósticos precisos sin dolor.' },
              { icon: <HeartPulse size={32} />, title: 'Calidad Humana', desc: 'Trato cálido y seguimiento detallado de cada paciente.' },
              { icon: <MapPin size={32} />, title: '2 Ubicaciones', desc: 'Sucursales en Mercedes Barrera y Ciudad Caucel.' },
            ].map((b) => (
              <div key={b.title} className="group bg-[#F4F8FF] hover:bg-[#0237F5] p-8 rounded-3xl border border-[#C6DDFD] hover:border-[#0237F5] transition-all duration-300 hover:-translate-y-2 cursor-default flex flex-col items-center text-center">
                <div className="text-[#0237F5] group-hover:text-white mb-5 transition-colors duration-300">
                  {b.icon}
                </div>
                <h3 className="text-lg font-bold text-[#0B2540] group-hover:text-white mb-2">{b.title}</h3>
                <p className="text-sm text-gray-600 group-hover:text-white/80 leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. TRATAMIENTOS ───────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        style={{
          backgroundImage: "url('/assets/fondo.jpeg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'multiply',
          backgroundColor: '#0237F5',
        }}
      >
        <div className="absolute inset-0 bg-[#0237F5]/85 pointer-events-none" />
        <div className="wrapper relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block bg-white/15 text-white text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
              Odontología y Ortodoncia
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-white leading-tight" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Transformamos vidas<br />a través de la sonrisa
            </h2>
            <p className="text-white/80 mt-6 max-w-2xl mx-auto text-lg">
              En Smile Up, somos especialistas dedicados a transformar tu sonrisa con el mejor cuidado y tecnología. ¡Sonríe con confianza!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {treatments.map((t) => (
              <div
                key={t.title}
                className="group bg-white/10 hover:bg-white border border-white/20 hover:border-white rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 cursor-pointer backdrop-blur-md"
              >
                <span className="text-[#00C2FF] group-hover:text-[#0237F5] mb-5 block transition-colors duration-300">
                  {t.icon}
                </span>
                <h3 className="font-bold text-white group-hover:text-[#0237F5] mb-3 text-xl leading-tight">{t.title}</h3>
                <p className="text-sm text-white/75 group-hover:text-gray-600 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. ANTES Y DESPUÉS INTERACTIVO ───────────── */}
      <section className="py-24 bg-[#F4F8FF]">
        <div className="wrapper">
          <div className="text-center mb-16">
            <span className="inline-block bg-[#0237F5]/10 text-[#0237F5] text-xs font-bold uppercase tracking-wider px-4 py-1.5 rounded-full mb-4">
              Resultados Reales
            </span>
            <h2 className="text-4xl lg:text-5xl font-black text-[#0B2540] leading-tight mb-6" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              La perfección no está en qué tan blancos son tus dientes...
            </h2>
            <p className="text-gray-600 text-lg max-w-3xl mx-auto leading-relaxed">
              ...sino en la confianza que proyectas con tu sonrisa. Hoy te enseñamos un comparativo de cómo transformamos vidas. Arrastra el control para ver la evolución.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto">
            <BeforeAfterSlider
              before="/assets/antes1.jpg"
              after="/assets/despues1.jpg"
              alt="Caso de Ortodoncia - Alineación"
              title="Alineación Estética"
              desc="Corrección de apiñamiento devolviendo funcionalidad y estética."
            />
            <BeforeAfterSlider
              before="/assets/antes2.jpg"
              after="/assets/despues2.jpg"
              alt="Caso de Cierre de Diastemas"
              title="Cierre de Diastemas"
              desc="Diseño de sonrisa enfocado en cerrar espacios y armonizar proporciones."
            />
            <BeforeAfterSlider
              before="/assets/antes3.jpg"
              after="/assets/despues3.jpg"
              alt="Caso de Ortodoncia Avanzada"
              title="Ortodoncia Funcional"
              desc="Recuperación de la mordida perfecta y sonrisa estética."
            />
            <BeforeAfterSlider
              before="/assets/antes4.jpg"
              after="/assets/despues4.jpg"
              alt="Restauración Estética"
              title="Restauración Total"
              desc="Transformación integral para devolver la confianza al sonreír."
            />
          </div>

          <div className="mt-16 text-center">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#0237F5] text-white font-bold rounded-full hover:bg-[#0032dd] transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 text-lg group"
            >
              <CalendarCheck className="w-5 h-5" />
              Da el primer paso hacia tu sonrisa
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* ── 5. COMUNIDAD Y TIKTOK ─────────────────────── */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="wrapper">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-5xl font-black text-[#0B2540] leading-tight" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                Únete a nuestra <span className="text-[#0237F5]">comunidad</span> digital
              </h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                Descubre consejos de salud dental, testimonios de pacientes reales y el día a día en Smile Up. Síguenos y forma parte de nuestra familia de sonrisas sanas.
              </p>
              
              <div className="flex flex-col gap-4">
                <a href={siteConfig.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-gray-50 hover:bg-[#F4F8FF] p-4 rounded-2xl border border-gray-100 hover:border-[#0237F5]/30 transition-all group">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-500 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform p-3">
                    <img src="/icons/insta-icon.svg" alt="Instagram" className="w-full h-full object-contain brightness-0 invert" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0B2540]">Instagram</h4>
                    <p className="text-sm text-gray-500">@smileup.clinicadental</p>
                  </div>
                </a>
                <a href={siteConfig.social.facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-gray-50 hover:bg-[#F4F8FF] p-4 rounded-2xl border border-gray-100 hover:border-[#0237F5]/30 transition-all group">
                  <div className="w-12 h-12 rounded-full bg-[#1877F2] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform p-3">
                    <img src="/icons/fb-icon.svg" alt="Facebook" className="w-full h-full object-contain brightness-0 invert" />
                  </div>
                  <div>
                    <h4 className="font-bold text-[#0B2540]">Facebook</h4>
                    <p className="text-sm text-gray-500">Clínica Smile Up</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-black min-h-[580px] flex items-center justify-center border-4 border-[#F4F8FF]">
              {/* TikTok Embed real */}
              <blockquote className="tiktok-embed" cite="https://www.tiktok.com/@smileup.clinicadental" data-unique-id="smileup.clinicadental" data-embed-type="creator" style={{ maxWidth: '780px', minWidth: '288px' }}>
                <section>
                  <a target="_blank" href="https://www.tiktok.com/@smileup.clinicadental?refer=creator_embed">@smileup.clinicadental</a>
                </section>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. UBICACIONES Y MAPAS ─────────────────────── */}
      <section className="py-24 bg-[#F4F8FF]" id="ubicaciones">
        <div className="wrapper">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-[#0B2540] leading-tight" style={{ fontFamily: "'Montserrat', sans-serif" }}>
              Visítanos en nuestras clínicas
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {/* Sucursal Sur */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col">
              <div className="p-8 pb-6 flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="bg-[#0237F5]/10 text-[#0237F5] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">Sucursal</span>
                    <h3 className="text-2xl font-black text-[#0B2540] mt-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>Mercedes Barrera</h3>
                  </div>
                  <div className="w-12 h-12 bg-[#0237F5] rounded-full flex items-center justify-center text-white shadow-lg">
                    <MapPin />
                  </div>
                </div>
                <p className="text-gray-600 mb-6 flex items-start gap-2">
                  <span className="mt-1">📍</span>
                  Calle 54A Núm. 569, Mérida, Yucatán
                </p>
                <a href="tel:9993904434" className="flex items-center justify-center gap-2 w-full py-3.5 bg-gray-50 hover:bg-[#0237F5] text-[#0B2540] hover:text-white font-bold rounded-xl transition-all duration-300">
                  <Phone size={18} />
                  999 390 4434
                </a>
              </div>
              <div className="h-[300px] w-full bg-gray-200">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d59608.59441366018!2d-89.6650389595085!3d20.97109467872399!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f5673f75e8847cf%3A0xf7dfb0ab1ec4a300!2sClinica%20Dental%2C%20Smile%20Up%20Sur!5e0!3m2!1ses-419!2smx!4v1781191007729!5m2!1ses-419!2smx" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa Sucursal Mercedes Barrera"
                />
              </div>
            </div>

            {/* Sucursal Caucel */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gray-100 flex flex-col">
              <div className="p-8 pb-6 flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <span className="bg-[#0237F5]/10 text-[#0237F5] text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">Sucursal</span>
                    <h3 className="text-2xl font-black text-[#0B2540] mt-3" style={{ fontFamily: "'Montserrat', sans-serif" }}>Caucel</h3>
                  </div>
                  <div className="w-12 h-12 bg-[#0237F5] rounded-full flex items-center justify-center text-white shadow-lg">
                    <MapPin />
                  </div>
                </div>
                <p className="text-gray-600 mb-6 flex items-start gap-2">
                  <span className="mt-1">📍</span>
                  Calle 70 Núm. 620, Ciudad Caucel
                </p>
                <a href="tel:9993900023" className="flex items-center justify-center gap-2 w-full py-3.5 bg-gray-50 hover:bg-[#0237F5] text-[#0B2540] hover:text-white font-bold rounded-xl transition-all duration-300">
                  <Phone size={18} />
                  999 390 0023
                </a>
              </div>
              <div className="h-[300px] w-full bg-gray-200">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119192.49234672946!2d-89.84524420273439!3d21.00203970000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8f567500243387eb%3A0x59062c33d03308ce!2sSmile%20Up!5e0!3m2!1ses-419!2smx!4v1781190944739!5m2!1ses-419!2smx" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Mapa Sucursal Caucel"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 7. CTA FINAL ─────────────────────────────────── */}
      <section
        className="py-24 relative overflow-hidden"
        id="contacto"
        style={{
          backgroundImage: "url('/assets/fondo.jpeg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundBlendMode: 'multiply',
          backgroundColor: '#0237F5',
        }}
      >
        <div className="absolute inset-0 bg-[#0237F5]/90 pointer-events-none" />
        <div className="wrapper relative z-10 text-center max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight" style={{ fontFamily: "'Montserrat', sans-serif" }}>
            ¿Listo para transformar<br />
            <span className="text-[#00C2FF]">tu sonrisa?</span>
          </h2>
          <p className="text-xl text-white/80 max-w-xl mx-auto leading-relaxed">
            Agenda tu consulta de diagnóstico hoy. Da el primer paso hacia tu sonrisa perfecta con los expertos de Smile Up.
          </p>
          <div className="flex flex-col sm:flex-row gap-5 justify-center pt-6">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#25D366] text-white font-black rounded-full hover:bg-[#1EBE56] transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 text-lg group"
            >
              <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform" />
              Agendar Valoración Dental
            </a>
            <a
              href={`mailto:${siteConfig.business.email}`}
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-2 border-white/30 text-white font-bold rounded-full hover:bg-white hover:text-[#0237F5] transition-all duration-300 text-lg group"
            >
              <Mail className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
              Contactar Especialista
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
