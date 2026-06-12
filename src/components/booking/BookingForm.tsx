import { useState } from 'react';
import { motion } from 'framer-motion';
import { supabase } from '../../lib/supabase';
import { siteConfig } from '../../site.config';
import { CalendarIcon, ClockIcon, PhoneIcon } from '../ui/Icons';
import { Button } from '../ui/Button';

export function BookingForm() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    service: '',
    date: '',
    time: '',
    name: '',
    phone: '',
    email: '',
  });

  const availableHours = ['09:00', '10:00', '11:00', '12:00', '16:00', '17:00', '18:00'];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Guardamos localmente en el navegador para que funcione la demostración 100% real visualmente
    setTimeout(() => {
      try {
        const newAppointment = {
          id: Math.random().toString(36).substr(2, 9),
          patient_name: formData.name,
          patient_phone: formData.phone,
          patient_email: formData.email,
          service: formData.service,
          appointment_date: `${formData.date}T${formData.time}:00`,
          status: 'pending'
        };
        
        const existing = JSON.parse(localStorage.getItem('dental_appointments') || '[]');
        localStorage.setItem('dental_appointments', JSON.stringify([...existing, newAppointment]));
        
        setSuccess(true);
      } catch (err) {
        console.error('Error al agendar cita:', err);
        alert('Hubo un error al intentar agendar tu cita. Por favor intenta por WhatsApp.');
      } finally {
        setLoading(false);
      }
    }, 1200);
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white p-8 md:p-12 rounded-3xl shadow-xl shadow-navy/5 text-center border border-gray-soft"
      >
        <div className="w-20 h-20 bg-aqua/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-electric" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-2xl font-black text-navy mb-4">¡Cita Solicitada!</h3>
        <p className="text-navy/70 mb-8 font-medium">
          Hemos recibido tu solicitud para el <strong>{formData.date}</strong> a las <strong>{formData.time}</strong>.
          En breve te contactaremos al {formData.phone} para confirmar tu asistencia.
        </p>
        <Button variant="outline" onClick={() => window.location.href = '/'}>
          Volver al Inicio
        </Button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white rounded-[2rem] shadow-xl shadow-navy/5 border border-gray-soft overflow-hidden">
      <div className="flex bg-off-white border-b border-gray-soft">
        <div className={`flex-1 text-center py-4 font-bold text-sm ${step >= 1 ? 'text-electric border-b-2 border-electric bg-white' : 'text-navy/40'}`}>
          1. Servicio
        </div>
        <div className={`flex-1 text-center py-4 font-bold text-sm ${step >= 2 ? 'text-electric border-b-2 border-electric bg-white' : 'text-navy/40'}`}>
          2. Fecha y Hora
        </div>
        <div className={`flex-1 text-center py-4 font-bold text-sm ${step >= 3 ? 'text-electric border-b-2 border-electric bg-white' : 'text-navy/40'}`}>
          3. Datos
        </div>
      </div>

      <div className="p-8 md:p-12">
        <form onSubmit={handleSubmit}>
          
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className="text-xl font-bold text-navy mb-6">¿Qué tratamiento necesitas?</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {siteConfig.services.map((svc) => (
                  <label key={svc.id} className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${formData.service === svc.title ? 'border-electric bg-electric/5' : 'border-gray-200 hover:border-electric/50'}`}>
                    <input
                      type="radio"
                      name="service"
                      value={svc.title}
                      checked={formData.service === svc.title}
                      onChange={handleChange}
                      className="hidden"
                    />
                    <div className="font-bold text-navy">{svc.title}</div>
                  </label>
                ))}
              </div>
              <div className="mt-10 flex justify-end">
                <Button type="button" onClick={() => setStep(2)} disabled={!formData.service}>
                  Continuar
                </Button>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className="text-xl font-bold text-navy mb-6">Selecciona el día y la hora</h3>
              
              <div className="mb-6">
                <label className="block text-sm font-bold text-navy mb-2 flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-electric" /> Día de tu cita
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-electric focus:ring-0 outline-none text-navy font-medium"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-bold text-navy mb-2 flex items-center gap-2">
                  <ClockIcon className="w-4 h-4 text-electric" /> Hora preferida
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {availableHours.map((hour) => (
                    <label key={hour} className={`py-3 text-center rounded-xl border-2 cursor-pointer font-bold transition-all ${formData.time === hour ? 'border-electric bg-electric/5 text-electric' : 'border-gray-200 text-navy hover:border-electric/50'}`}>
                      <input
                        type="radio"
                        name="time"
                        value={hour}
                        checked={formData.time === hour}
                        onChange={handleChange}
                        className="hidden"
                      />
                      {hour}
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-10 flex justify-between">
                <Button variant="outline" type="button" onClick={() => setStep(1)}>Atrás</Button>
                <Button type="button" onClick={() => setStep(3)} disabled={!formData.date || !formData.time}>
                  Continuar
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h3 className="text-xl font-bold text-navy mb-6">Completa tus datos de contacto</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-bold text-navy mb-2">Nombre completo</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Ej. Juan Pérez"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-electric focus:ring-0 outline-none text-navy font-medium"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold text-navy mb-2 flex items-center gap-2">
                    <PhoneIcon className="w-4 h-4 text-electric" /> Teléfono / WhatsApp
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    placeholder="Ej. 999 123 4567"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-electric focus:ring-0 outline-none text-navy font-medium"
                  />
                </div>

                <div>
                  <label className="block text-sm font-bold text-navy mb-2">Correo Electrónico (Opcional)</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="correo@ejemplo.com"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-electric focus:ring-0 outline-none text-navy font-medium"
                  />
                </div>
              </div>

              <div className="mt-10 flex justify-between">
                <Button variant="outline" type="button" onClick={() => setStep(2)}>Atrás</Button>
                <Button type="submit" disabled={loading || !formData.name || !formData.phone}>
                  {loading ? 'Procesando...' : 'Confirmar Cita'}
                </Button>
              </div>
            </motion.div>
          )}

        </form>
      </div>
    </div>
  );
}
