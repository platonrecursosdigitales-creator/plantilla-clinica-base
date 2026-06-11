/**
 * booking.service.ts
 * Servicio de reservas de citas.
 * Inactivo mientras backendConfig.booking.enabled === false.
 * NO crea citas falsas. NO simula éxito.
 */

import { backendConfig } from '@/config/backend.config';

export interface BookingData {
  name:      string;
  phone:     string;
  email:     string;
  service:   string;
  date:      string;
  message?:  string;
}

export type BookingResult =
  | { status: 'disabled';       message: string }
  | { status: 'success';        bookingId: string }
  | { status: 'error';          message: string };

class BookingService {
  async getAvailability(_date: Date): Promise<never[]> {
    if (!backendConfig.booking.enabled) return [];
    // TODO: implementar cuando Calendar esté configurado
    return [];
  }

  async createBooking(_data: BookingData): Promise<BookingResult> {
    if (!backendConfig.booking.enabled) {
      return {
        status:  'disabled',
        message: 'Sistema de citas no configurado. Usa WhatsApp o teléfono por ahora.',
      };
    }
    // TODO: implementar flujo completo de reserva
    return { status: 'error', message: 'No implementado aún' };
  }

  async cancelBooking(_bookingId: string): Promise<{ error: string | null }> {
    if (!backendConfig.booking.enabled) {
      return { error: 'Sistema de citas no configurado' };
    }
    return { error: 'No implementado aún' };
  }
}

export const bookingService = new BookingService();
