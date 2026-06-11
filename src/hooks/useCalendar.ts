/**
 * useCalendar.ts
 * Hook de Google Calendar.
 * Mientras backendConfig.googleCalendar.enabled === false, devuelve estado neutral.
 */

import { useState } from 'react';
import { backendConfig } from '@/config/backend.config';

export interface CalendarState {
  connected: boolean;
  loading:   boolean;
  error:     string | null;
  status:    'disabled' | 'not_configured' | 'disconnected' | 'connected' | 'error';
  events:    CalendarEvent[];
}

export interface CalendarEvent {
  id:        string;
  title:     string;
  start:     string;
  end:       string;
  attendees: string[];
}

export function useCalendar(): CalendarState & {
  connect:    () => void;
  disconnect: () => void;
  refresh:    () => void;
} {
  const [state] = useState<CalendarState>(() => ({
    connected: false,
    loading:   false,
    error:     null,
    status:    backendConfig.googleCalendar.enabled ? 'disconnected' : 'disabled',
    events:    [],
  }));

  const connect = () => {
    if (!backendConfig.googleCalendar.enabled) {
      console.info('[Calendar] Integración desactivada. Ver docs/GOOGLE-CALENDAR.md');
      return;
    }
    // TODO: iniciar flujo OAuth con Edge Function calendar-connect
  };

  const disconnect = () => {
    if (!backendConfig.googleCalendar.enabled) return;
    // TODO: llamar Edge Function calendar-disconnect
  };

  const refresh = () => {
    if (!backendConfig.googleCalendar.enabled) return;
    // TODO: llamar Edge Function calendar-events
  };

  return { ...state, connect, disconnect, refresh };
}
