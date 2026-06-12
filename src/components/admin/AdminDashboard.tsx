import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '../../lib/supabase';
import { Button } from '../ui/Button';
import { CalendarIcon, ClockIcon, UsersIcon, CheckCircleIcon, XCircleIcon, SettingsIcon } from '../ui/Icons';

type Tab = 'agenda' | 'disponibilidad';

export function AdminDashboard({ session, onLogout }: { session: any, onLogout: () => void }) {
  const [activeTab, setActiveTab] = useState<Tab>('agenda');

  return (
    <div className="bg-white rounded-[2rem] shadow-xl shadow-navy/5 border border-gray-soft overflow-hidden w-full max-w-5xl mx-auto">
      {/* Header Panel */}
      <div className="bg-navy px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-electric/20 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xl">{session?.user?.email?.charAt(0).toUpperCase()}</span>
          </div>
          <div>
            <h2 className="text-white font-black text-xl">Panel Administrativo</h2>
            <p className="text-aqua text-sm font-medium">{session?.user?.email}</p>
          </div>
        </div>
        <Button variant="outline-white" size="sm" onClick={onLogout} className="border-white/20 text-white hover:bg-white/10">
          Cerrar Sesión
        </Button>
      </div>

      {/* Tabs Navigation */}
      <div className="flex border-b border-gray-soft bg-off-white">
        <button
          onClick={() => setActiveTab('agenda')}
          className={`flex-1 flex items-center justify-center gap-2 py-4 font-bold text-sm transition-colors ${
            activeTab === 'agenda' ? 'text-electric border-b-2 border-electric bg-white' : 'text-navy/50 hover:bg-white/50'
          }`}
        >
          <CalendarIcon className="w-5 h-5" /> Mi Agenda
        </button>
        <button
          onClick={() => setActiveTab('disponibilidad')}
          className={`flex-1 flex items-center justify-center gap-2 py-4 font-bold text-sm transition-colors ${
            activeTab === 'disponibilidad' ? 'text-electric border-b-2 border-electric bg-white' : 'text-navy/50 hover:bg-white/50'
          }`}
        >
          <SettingsIcon className="w-5 h-5" /> Disponibilidad
        </button>
      </div>

      {/* Content Area */}
      <div className="p-8">
        <AnimatePresence mode="wait">
          {activeTab === 'agenda' && (
            <motion.div
              key="agenda"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <AgendaView />
            </motion.div>
          )}

          {activeTab === 'disponibilidad' && (
            <motion.div
              key="disponibilidad"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <DisponibilidadView />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function AgendaView() {
  const [appointments, setAppointments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      // Leer del localStorage para que funcione sin necesidad de la base de datos (demostración)
      const existing = JSON.parse(localStorage.getItem('dental_appointments') || '[]');
      
      // Ordenar por fecha
      existing.sort((a: any, b: any) => new Date(a.appointment_date).getTime() - new Date(b.appointment_date).getTime());
      
      setAppointments(existing);
    } catch (err: any) {
      console.error('Error cargando citas:', err.message);
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const existing = JSON.parse(localStorage.getItem('dental_appointments') || '[]');
      const updated = existing.map((a: any) => a.id === id ? { ...a, status: newStatus } : a);
      localStorage.setItem('dental_appointments', JSON.stringify(updated));
      setAppointments(updated);
    } catch (err) {
      console.error("No se pudo actualizar");
    }
  };

  if (loading) return <div className="py-12 text-center text-navy/50 font-medium">Cargando agenda...</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-black text-navy flex items-center gap-2">
          <UsersIcon className="w-6 h-6 text-electric" /> Próximas Citas
        </h3>
        <span className="bg-electric/10 text-electric font-bold px-4 py-1 rounded-full text-sm">
          {appointments.length} totales
        </span>
      </div>

      {appointments.length === 0 ? (
        <div className="text-center py-12 bg-off-white rounded-2xl border border-dashed border-gray-300">
          <p className="text-navy/50 font-bold">No hay citas programadas por ahora.</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {appointments.map((apt) => {
            const date = new Date(apt.appointment_date);
            const dateStr = date.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long' });
            const timeStr = date.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });

            return (
              <div key={apt.id} className="flex flex-col md:flex-row items-center justify-between p-4 rounded-xl border border-gray-200 bg-white hover:border-electric/30 transition-colors gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="font-bold text-navy text-lg">{apt.patient_name}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                      apt.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                      apt.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                      'bg-orange-100 text-orange-700'
                    }`}>
                      {apt.status === 'pending' ? 'Pendiente' : apt.status === 'confirmed' ? 'Confirmada' : 'Cancelada'}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-navy/70 flex flex-wrap gap-x-4 gap-y-1">
                    <span className="flex items-center gap-1"><ClockIcon className="w-4 h-4" /> {dateStr} a las {timeStr}</span>
                    <span className="flex items-center gap-1 text-electric"><SettingsIcon className="w-4 h-4" /> {apt.service}</span>
                    <span>📞 {apt.patient_phone}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 w-full md:w-auto">
                  {apt.status === 'pending' && (
                    <>
                      <button onClick={() => updateStatus(apt.id, 'confirmed')} className="flex-1 md:flex-none flex items-center justify-center gap-1 px-4 py-2 bg-green-50 text-green-600 hover:bg-green-500 hover:text-white rounded-lg font-bold text-sm transition-colors">
                        <CheckCircleIcon className="w-5 h-5" /> Confirmar
                      </button>
                      <button onClick={() => updateStatus(apt.id, 'cancelled')} className="flex-1 md:flex-none flex items-center justify-center gap-1 px-4 py-2 bg-red-50 text-red-600 hover:bg-red-500 hover:text-white rounded-lg font-bold text-sm transition-colors">
                        <XCircleIcon className="w-5 h-5" /> Rechazar
                      </button>
                    </>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

function DisponibilidadView() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Días laborables (L-S)
  const [workingDays, setWorkingDays] = useState({
    1: true, // Lunes
    2: true, 
    3: true, 
    4: true, 
    5: true, 
    6: true, // Sabado
    0: false // Domingo
  });

  const daysLabels = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

  const handleSave = () => {
    setLoading(true);
    // Simulación de guardado en la tabla clinic_settings
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    }, 1000);
  };

  const toggleDay = (dayIndex: number) => {
    setWorkingDays(prev => ({ ...prev, [dayIndex]: !(prev as any)[dayIndex] }));
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8">
      <div className="text-center">
        <h3 className="text-2xl font-black text-navy mb-2">Configura tu Horario</h3>
        <p className="text-navy/70 text-sm font-medium">Los pacientes solo verán los días y bloques que marques como disponibles aquí.</p>
      </div>

      <div className="bg-off-white p-6 rounded-2xl border border-gray-soft">
        <h4 className="font-bold text-navy mb-4 border-b border-gray-200 pb-2">Días Laborales</h4>
        <div className="flex flex-wrap gap-3">
          {[1,2,3,4,5,6,0].map(day => (
            <button
              key={day}
              onClick={() => toggleDay(day)}
              className={`px-4 py-2 rounded-xl font-bold text-sm transition-all border-2 ${
                (workingDays as any)[day] 
                  ? 'border-electric bg-electric/10 text-electric' 
                  : 'border-gray-200 bg-white text-navy/40 hover:border-gray-300'
              }`}
            >
              {daysLabels[day]}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-off-white p-6 rounded-2xl border border-gray-soft">
        <h4 className="font-bold text-navy mb-4 border-b border-gray-200 pb-2">Bloques de Hora Estándar</h4>
        <p className="text-sm font-medium text-navy/60 mb-4">
          Por ahora los turnos se dividen en intervalos de 1 hora. Selecciona los horarios que atiendes.
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {['09:00', '10:00', '11:00', '12:00', '16:00', '17:00', '18:00', '19:00'].map(hour => (
            <div key={hour} className="px-3 py-2 bg-white rounded-lg border border-gray-200 text-center font-bold text-navy text-sm">
              {hour}
            </div>
          ))}
        </div>
      </div>

      <div className="pt-4 flex justify-end items-center gap-4">
        {success && <span className="text-green-600 font-bold text-sm">¡Guardado con éxito!</span>}
        <Button onClick={handleSave} disabled={loading}>
          {loading ? 'Guardando...' : 'Guardar Configuración'}
        </Button>
      </div>
    </div>
  );
}
