/**
 * calendar.service.ts
 * Servicio de Google Calendar vía Edge Functions de Supabase.
 * Inactivo mientras backendConfig.googleCalendar.enabled === false.
 */

import { backendConfig } from '@/config/backend.config';

export type CalendarStatus = 'disabled' | 'not_configured' | 'disconnected' | 'connected' | 'error';

class CalendarService {
  getStatus(): CalendarStatus {
    if (!backendConfig.googleCalendar.enabled) return 'disabled';
    return 'disconnected';
  }

  async connect(): Promise<{ error: string | null }> {
    if (!backendConfig.googleCalendar.enabled) {
      return { error: 'Integración de Calendar desactivada. Ver backend.config.ts y docs/GOOGLE-CALENDAR.md' };
    }
    // TODO: llamar Edge Function calendar-connect/
    return { error: 'No implementado aún' };
  }

  async getEvents(_from: Date, _to: Date) {
    if (!backendConfig.googleCalendar.enabled) return [];
    // TODO: llamar Edge Function calendar-events/
    return [];
  }

  async createEvent(_data: Record<string, unknown>) {
    if (!backendConfig.googleCalendar.enabled) {
      return { error: 'Calendar desactivado' };
    }
    // TODO: llamar Edge Function calendar-create/
    return { error: 'No implementado aún' };
  }

  async disconnect() {
    if (!backendConfig.googleCalendar.enabled) return;
    // TODO: llamar Edge Function calendar-disconnect/
  }
}

export const calendarService = new CalendarService();
