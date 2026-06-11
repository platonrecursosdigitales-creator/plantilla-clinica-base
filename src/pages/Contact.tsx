import { useState, type FormEvent } from 'react';
import { SectionHeading } from '@/components/common/SectionHeading';
import { Button } from '@/components/common/Button';
import { siteConfig } from '@/config/site.config';
import { useScrollAnimation } from '@/hooks/useScrollAnimation';

export function Contact() {
  const scrollRef = useScrollAnimation<HTMLDivElement>();
  const { business } = siteConfig;

  // Form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [treatment, setTreatment] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simular envío de datos
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setName('');
      setPhone('');
      setEmail('');
      setTreatment('');
      setMessage('');
    }, 1200);
  };

  return (
    <div ref={scrollRef} className="bg-brand-surface min-h-screen py-16 sm:py-24">
      <div className="wrapper">
        <SectionHeading
          kicker="Agendar Cita"
          title="Comienza el camino hacia tu nueva sonrisa"
          subtitle="Completa el formulario y uno de nuestros asesores te contactará a la brevedad para confirmar tu horario."
          className="mb-16 anim-fade-up"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Info de contacto */}
          <div className="lg:col-span-5 space-y-8 anim-fade-up">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-6">
              <h3 className="text-xl font-bold text-brand-text">Datos de contacto</h3>
              <ul className="space-y-4">
                {business.phone && (
                  <li className="flex items-start gap-4">
                    <span className="text-xl">📞</span>
                    <div>
                      <p className="text-xs text-brand-muted uppercase font-bold tracking-wider">Teléfono de contacto</p>
                      <a href={`tel:${business.phone}`} className="text-sm font-semibold text-brand-primary hover:text-brand-secondary">
                        {business.phone}
                      </a>
                    </div>
                  </li>
                )}
                {business.email && (
                  <li className="flex items-start gap-4">
                    <span className="text-xl">✉️</span>
                    <div>
                      <p className="text-xs text-brand-muted uppercase font-bold tracking-wider">Correo electrónico</p>
                      <a href={`mailto:${business.email}`} className="text-sm font-semibold text-brand-primary hover:text-brand-secondary">
                        {business.email}
                      </a>
                    </div>
                  </li>
                )}
                {business.address && (
                  <li className="flex items-start gap-4">
                    <span className="text-xl">📍</span>
                    <div>
                      <p className="text-xs text-brand-muted uppercase font-bold tracking-wider">Dirección clínica</p>
                      <p className="text-sm font-semibold text-brand-primary">
                        {business.address}
                      </p>
                      {business.city && business.state && (
                        <p className="text-xs text-brand-muted mt-0.5">{business.city}, {business.state}</p>
                      )}
                    </div>
                  </li>
                )}
              </ul>
            </div>

            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-xl font-bold text-brand-text">Horarios de atención</h3>
              <ul className="space-y-2 text-sm text-brand-muted font-medium">
                <li className="flex justify-between"><span>Lunes a Viernes</span> <span className="text-brand-primary">9:00 AM - 7:00 PM</span></li>
                <li className="flex justify-between"><span>Sábados</span> <span className="text-brand-primary">9:00 AM - 2:00 PM</span></li>
                <li className="flex justify-between"><span>Domingos</span> <span className="text-red-500 font-semibold">Cerrado</span></li>
              </ul>
            </div>
          </div>

          {/* Formulario */}
          <div className="lg:col-span-7 anim-scale-in anim-delay-200">
            <div className="bg-white p-8 sm:p-10 rounded-2xl border border-gray-100 shadow-card">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-green-100 text-green-500 flex items-center justify-center mx-auto text-2xl">
                    ✓
                  </div>
                  <h3 className="text-2xl font-bold text-brand-text">¡Solicitud recibida!</h3>
                  <p className="text-sm text-brand-muted max-w-sm mx-auto leading-relaxed">
                    Hemos recibido tus datos correctamente. Uno de nuestros odontólogos o coordinadores de citas te llamará pronto.
                  </p>
                  <div className="pt-4">
                    <Button onClick={() => setSubmitted(false)} variant="outline" size="sm">
                      Enviar otra solicitud
                    </Button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h3 className="text-2xl font-bold text-brand-text">Solicitar valoración</h3>
                  <p className="text-sm text-brand-muted">
                    Ingresa tus datos a continuación y nos comunicaremos contigo a la brevedad.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="name" className="text-xs font-bold uppercase text-brand-muted tracking-wider">
                        Nombre completo *
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="px-4 py-3 border border-gray-200 rounded-xl focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all text-sm font-medium"
                        placeholder="Ej. Juan Pérez"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="text-xs font-bold uppercase text-brand-muted tracking-wider">
                        Teléfono celular *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="px-4 py-3 border border-gray-200 rounded-xl focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all text-sm font-medium"
                        placeholder="Ej. 5512345678"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="email" className="text-xs font-bold uppercase text-brand-muted tracking-wider">
                      Correo electrónico
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="px-4 py-3 border border-gray-200 rounded-xl focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all text-sm font-medium"
                      placeholder="Ej. juan@correo.com"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="treatment" className="text-xs font-bold uppercase text-brand-muted tracking-wider">
                      Tratamiento de interés
                    </label>
                    <select
                      id="treatment"
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      className="px-4 py-3 border border-gray-200 rounded-xl focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all text-sm font-medium bg-white"
                    >
                      <option value="">Selecciona una opción</option>
                      <option value="implantes">Implantes Dentales</option>
                      <option value="ortodoncia">Ortodoncia</option>
                      <option value="diseno-sonrisa">Diseño de Sonrisa</option>
                      <option value="carillas">Carillas Dentales</option>
                      <option value="blanqueamiento">Blanqueamiento Dental</option>
                      <option value="otro">Otro tratamiento</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="text-xs font-bold uppercase text-brand-muted tracking-wider">
                      Mensaje / Comentarios
                    </label>
                    <textarea
                      id="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="px-4 py-3 border border-gray-200 rounded-xl focus:border-brand-primary focus:ring-1 focus:ring-brand-primary outline-none transition-all text-sm font-medium resize-none"
                      placeholder="Cuéntanos un poco más sobre lo que necesitas..."
                    />
                  </div>

                  <Button type="submit" variant="primary" fullWidth size="lg" disabled={loading}>
                    {loading ? 'Enviando...' : 'Enviar solicitud'}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
