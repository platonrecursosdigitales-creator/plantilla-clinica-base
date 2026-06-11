/**
 * Hero.tsx  —  Smile Up Clínica Dental
 * ────────────────────────────────────────────────────────────────────────
 * Hero premium con degradado azul → blanco, foto recortada de la Dra. Marjorie
 * sosteniendo la dentadura como imagen principal.
 * Animaciones escalonadas con Framer Motion.
 * Colores del manual de marca:
 *   Azul eléctrico  #0237F5
 *   Azul profundo   #032690
 *   Azul sombra     #011B5C
 *   Cian (solo titulares grandes) #00C2FF  — NO usar para texto pequeño
 *   Blanco           #FFFFFF
 */
import React from 'react';
import { motion } from 'framer-motion';
import { FloatingCalendarCTA } from '../motion/FloatingCalendarCTA';
import { standardEase } from '../../config/motion.tokens';

/* ── Partículas / destellos decorativos ─────────────────────────────── */
const sparkles = [
  { top: '12%', left: '8%',  size: 6,  delay: 0 },
  { top: '22%', left: '55%', size: 4,  delay: 0.6 },
  { top: '68%', left: '12%', size: 5,  delay: 1.2 },
  { top: '80%', left: '42%', size: 3,  delay: 0.3 },
  { top: '35%', left: '90%', size: 5,  delay: 0.9 },
  { top: '55%', left: '78%', size: 4,  delay: 1.5 },
  { top: '15%', left: '72%', size: 6,  delay: 0.4 },
];

const Sparkle = ({ top, left, size, delay }: { top: string; left: string; size: number; delay: number }) => (
  <motion.div
    className="absolute pointer-events-none"
    style={{ top, left }}
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: [0, 1, 0.6, 1, 0], scale: [0, 1, 0.8, 1, 0] }}
    transition={{ duration: 4, delay, repeat: Infinity, repeatDelay: 2 }}
  >
    <svg width={size * 2} height={size * 2} viewBox="0 0 24 24" fill="white">
      <path d="M12 0L14.59 8.41L23 12L14.59 15.59L12 24L9.41 15.59L1 12L9.41 8.41Z" />
    </svg>
  </motion.div>
);

/* ── Estadísticas ───────────────────────────────────────────────────── */
const stats = [
  { value: '+2,000',  label: 'Sonrisas' },
  { value: '4.9★',    label: 'Google' },
  { value: '10+',     label: 'Años' },
];

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#011B5C]">

      {/* ── Fondo: Degradado diagonal + patrón ondas ─────────────── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(135deg, #011B5C 0%, #032690 35%, #0237F5 65%, #0060FF 100%),
            url('/assets/fondo.jpeg')
          `,
          backgroundSize: 'cover, cover',
          backgroundPosition: 'center, center',
          backgroundBlendMode: 'normal, soft-light',
        }}
      />

      {/* Capa azul translúcida extra para profundidad */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#011B5C]/40 via-transparent to-[#0237F5]/30 pointer-events-none" />

      {/* Destellos animados */}
      {sparkles.map((s, i) => (
        <Sparkle key={i} {...s} />
      ))}

      {/* ── Contenido ─────────────────────────────────────────────── */}
      <div className="relative z-10 wrapper">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-end min-h-[92vh] pt-24 pb-0 lg:pb-0">

          {/* ■ Columna izquierda — COPY ──────────────────────────── */}
          <div className="flex flex-col gap-5 pb-16 lg:pb-24">

            {/* Kicker pill */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: standardEase }}
              className="inline-flex items-center gap-2 w-fit"
            >
              <span className="bg-white/15 backdrop-blur-md border border-white/25 rounded-full px-4 py-1.5 text-white/90 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                Mérida, Yucatán · 2 Sucursales
              </span>
            </motion.div>

            {/* Titular */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: standardEase }}
              className="text-[3.2rem] md:text-[4rem] lg:text-[4.8rem] xl:text-[5.5rem] font-black text-white leading-[0.95] tracking-[-0.03em]"
              style={{ fontFamily: "'Montserrat', sans-serif" }}
            >
              Cambia la
              <br />
              historia
              <br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-[#79DAFF]">
                de tu sonrisa
              </span>
            </motion.h1>

            {/* Subtítulo */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: standardEase }}
              className="text-base md:text-lg text-white/75 max-w-md leading-relaxed font-medium"
            >
              Ortodoncia, estética dental y atención personalizada.
              <span className="text-white font-semibold"> Sin dolor, sin miedo.</span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35, ease: standardEase }}
              className="flex flex-col sm:flex-row gap-3 mt-2"
            >
              <FloatingCalendarCTA label="Agenda tu cita gratis" />

              <a
                href="tel:9993904434"
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold border-2 border-white/40 text-white hover:bg-white hover:text-[#0237F5] transition-all duration-300 text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
                999 390 4434
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="flex items-center gap-6 mt-4 pt-5 border-t border-white/15"
            >
              {stats.map((s, i) => (
                <React.Fragment key={s.label}>
                  {i > 0 && <div className="w-px h-8 bg-white/15" />}
                  <div className="flex flex-col">
                    <span className="font-black text-white text-xl leading-none" style={{ fontFamily: "'Montserrat', sans-serif" }}>{s.value}</span>
                    <span className="text-[11px] text-white/50 mt-0.5 uppercase tracking-wider font-semibold">{s.label}</span>
                  </div>
                </React.Fragment>
              ))}
            </motion.div>
          </div>

          {/* ■ Columna derecha — FOTO Dra. Marjorie ─────────────── */}
          <div className="relative flex items-end justify-center lg:justify-end">

            {/* Círculo degradado detrás de la foto */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.2, ease: standardEase }}
              className="absolute bottom-0 right-0 lg:right-8 w-[85%] max-w-[480px] aspect-square rounded-full"
              style={{
                background: 'radial-gradient(circle at 50% 60%, #0237F5 0%, #032690 50%, transparent 72%)',
              }}
            />

            {/* Foto principal — recortada sin marco, fondo transparente */}
            <motion.img
              src="/assets/3-convertido-de-png.webp"
              alt="Dra. Marjorie – Smile Up – Especialista en Ortodoncia"
              className="relative z-10 w-[115%] max-w-[580px] h-auto object-contain drop-shadow-2xl lg:-ml-12"
              style={{ marginBottom: '60px' }}
              initial={{ opacity: 0, y: 60, scale: 0.95 }}
              animate={{ opacity: 1, y: -20, scale: 1.05 }}
              transition={{ duration: 0.9, delay: 0.15, ease: standardEase }}
            />

            {/* Badge "Sin dolor" — izquierda */}
            <motion.div
              initial={{ opacity: 0, x: -30, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 1.0, type: 'spring', stiffness: 120 }}
              className="absolute z-20 left-0 lg:-left-4 top-[30%] bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-full bg-[#0237F5] flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </div>
              <div>
                <p className="text-[10px] text-[#032690]/60 font-semibold uppercase tracking-wider leading-none">Ortodoncia</p>
                <p className="font-black text-[#032690] text-sm leading-tight">Sin Dolor</p>
              </div>
            </motion.div>

            {/* Badge "Google Reviews" — derecha */}
            <motion.div
              initial={{ opacity: 0, x: 30, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 1.3, type: 'spring', stiffness: 120 }}
              className="absolute z-20 right-0 lg:-right-4 top-[55%] bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-3"
            >
              <div className="w-9 h-9 rounded-full bg-yellow-400 flex items-center justify-center shrink-0">
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              </div>
              <div>
                <p className="font-black text-gray-900 text-sm leading-tight">4.9 / 5</p>
                <p className="text-[10px] text-gray-500 font-semibold leading-none">Google Reviews</p>
              </div>
            </motion.div>

            {/* Badge "Dra. Marjorie" — inferior */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6, ease: standardEase }}
              className="absolute z-20 bottom-8 left-1/2 -translate-x-1/2 bg-[#032690]/90 backdrop-blur-lg rounded-full px-6 py-2.5 shadow-xl flex items-center gap-3"
            >
              <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <div>
                <p className="text-white font-bold text-sm leading-none">Dra. Marjorie</p>
                <p className="text-white/60 text-[10px] leading-tight">Cirujana Dentista · Ortodoncia</p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* ── Ola de transición ─────────────────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 overflow-hidden leading-none z-20">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="w-full h-16 md:h-20">
          <defs>
            <linearGradient id="wave-grad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#F4F8FF" />
              <stop offset="100%" stopColor="#FFFFFF" />
            </linearGradient>
          </defs>
          <path d="M0,45 C280,90 560,10 840,50 C1120,90 1300,25 1440,45 L1440,80 L0,80 Z" fill="url(#wave-grad)" />
        </svg>
      </div>
    </section>
  );
};
