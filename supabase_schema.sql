-- 1. Tabla de Citas (Appointments)
CREATE TABLE appointments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_name TEXT NOT NULL,
  patient_phone TEXT NOT NULL,
  patient_email TEXT,
  service TEXT NOT NULL,
  appointment_date TIMESTAMP WITH TIME ZONE NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Tabla de Configuración de Horarios (Clinic Settings)
CREATE TABLE clinic_settings (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  working_days JSONB DEFAULT '{"0": false, "1": true, "2": true, "3": true, "4": true, "5": true, "6": true}'::jsonb,
  time_blocks JSONB DEFAULT '["09:00", "10:00", "11:00", "12:00", "16:00", "17:00", "18:00", "19:00"]'::jsonb,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Opcional: Insertar configuración inicial por defecto
INSERT INTO clinic_settings (working_days, time_blocks) 
VALUES ('{"0": false, "1": true, "2": true, "3": true, "4": true, "5": true, "6": true}'::jsonb, '["09:00", "10:00", "11:00", "12:00", "16:00", "17:00", "18:00", "19:00"]'::jsonb);

-- Habilitar Políticas de Seguridad (RLS) - Muy Básico
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinic_settings ENABLE ROW LEVEL SECURITY;

-- Permitir lectura anónima de configuración (para que el paciente vea qué horas están disponibles)
CREATE POLICY "Allow public read of settings" ON clinic_settings FOR SELECT USING (true);

-- Permitir inserción anónima de citas (para que el paciente pueda agendar)
CREATE POLICY "Allow public insert to appointments" ON appointments FOR INSERT WITH CHECK (true);

-- Permitir al administrador ver y editar citas
-- (Requiere que el doctor esté logueado)
CREATE POLICY "Allow admin all on appointments" ON appointments FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Allow admin all on settings" ON clinic_settings FOR ALL USING (auth.role() = 'authenticated');
