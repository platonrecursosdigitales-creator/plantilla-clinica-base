import { useState } from 'react';
import { Button } from '@/components/common/Button';

export function Panel() {
  const [activeTab, setActiveTab] = useState('citas');

  // Datos mockeados del paciente
  const patient = {
    name: 'José Damian',
    email: 'damian@correo.com',
    status: 'Activo',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80',
  };

  const appointments = [
    { id: '1', date: '2026-06-15', time: '10:00 AM', dentist: 'Dr. Héctor Silva', treatment: 'Limpieza dental', status: 'Confirmada' },
    { id: '2', date: '2026-07-02', time: '11:30 AM', dentist: 'Dra. Sofía Mendoza', treatment: 'Control de Ortodoncia', status: 'Pendiente' },
  ];

  const history = [
    { id: '101', date: '2026-03-12', treatment: 'Valoración inicial', cost: '$500 MXN', paymentStatus: 'Pagado' },
    { id: '102', date: '2026-04-05', treatment: 'Resina de alta estética', cost: '$1,200 MXN', paymentStatus: 'Pagado' },
  ];

  return (
    <div className="panel-bg min-h-screen pt-8 pb-16">
      <div className="wrapper max-w-6xl">
        {/* Header del Panel */}
        <div className="bg-white rounded-2xl p-6 mb-8 border border-gray-100 shadow-soft flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-brand-accent/20 flex items-center justify-center font-bold text-xl text-brand-primary">
              JD
            </div>
            <div>
              <h2 className="text-xl font-bold text-brand-text">Hola, {patient.name}</h2>
              <p className="text-xs text-brand-muted font-medium">{patient.email} • ID: #48123</p>
            </div>
          </div>

          <div className="flex gap-2">
            <Button as="a" href="/contacto" variant="primary" size="sm">
              Nueva Cita
            </Button>
            <Button as="a" href="/" variant="outline" size="sm">
              Salir
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Menu Lateral */}
          <div className="md:col-span-3 space-y-2">
            <button
              onClick={() => setActiveTab('citas')}
              className={`w-full text-left px-5 py-3.5 rounded-xl font-bold text-sm transition-all ${
                activeTab === 'citas' ? 'bg-brand-primary text-white shadow-soft' : 'bg-white text-gray-700 hover:bg-brand-surface'
              }`}
            >
              📅 Mis Citas
            </button>
            <button
              onClick={() => setActiveTab('historial')}
              className={`w-full text-left px-5 py-3.5 rounded-xl font-bold text-sm transition-all ${
                activeTab === 'historial' ? 'bg-brand-primary text-white shadow-soft' : 'bg-white text-gray-700 hover:bg-brand-surface'
              }`}
            >
              📜 Historial Médico
            </button>
            <button
              onClick={() => setActiveTab('pagos')}
              className={`w-full text-left px-5 py-3.5 rounded-xl font-bold text-sm transition-all ${
                activeTab === 'pagos' ? 'bg-brand-primary text-white shadow-soft' : 'bg-white text-gray-700 hover:bg-brand-surface'
              }`}
            >
              💳 Pagos y Facturas
            </button>
          </div>

          {/* Area Principal */}
          <div className="md:col-span-9">
            <div className="panel-card p-8 min-h-[400px]">
              {activeTab === 'citas' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-brand-text mb-1">Próximas citas</h3>
                    <p className="text-xs text-brand-muted">Aquí puedes consultar tus citas agendadas y su estado de confirmación.</p>
                  </div>

                  <div className="space-y-4">
                    {appointments.map((appointment) => (
                      <div key={appointment.id} className="p-5 border border-gray-100 rounded-xl bg-brand-surface/50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <p className="font-bold text-brand-text text-base">{appointment.treatment}</p>
                          <p className="text-xs text-brand-muted mt-1">Dentista: {appointment.dentist}</p>
                          <p className="text-xs text-brand-muted font-semibold mt-1">📅 {appointment.date} a las {appointment.time}</p>
                        </div>
                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                          appointment.status === 'Confirmada' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                        }`}>
                          {appointment.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'historial' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-bold text-brand-text mb-1">Historial clínico reciente</h3>
                    <p className="text-xs text-brand-muted">Tratamientos realizados y notas de evolución.</p>
                  </div>

                  <div className="space-y-4">
                    {history.map((item) => (
                      <div key={item.id} className="p-5 border border-gray-100 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div>
                          <p className="font-bold text-brand-text text-base">{item.treatment}</p>
                          <p className="text-xs text-brand-muted mt-1">Realizado: {item.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-sm text-brand-text">{item.cost}</p>
                          <span className="text-xs font-bold text-green-600">✓ {item.paymentStatus}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'pagos' && (
                <div className="text-center py-16 space-y-4">
                  <span className="text-4xl">💳</span>
                  <h3 className="text-lg font-bold text-brand-text">No hay facturas pendientes</h3>
                  <p className="text-sm text-brand-muted max-w-sm mx-auto leading-relaxed">
                    Todos tus tratamientos han sido liquidados o no tienes cargos pendientes en tu cuenta.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
