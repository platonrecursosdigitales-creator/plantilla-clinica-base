/**
 * API Service stubs para la fase 2 de integración
 */

// ── Booking Motor (GHL + Supabase) ───────────────────────────
export const bookingService = {
  getAvailableSlots: async (date: string) => {
    console.log('Stub: getAvailableSlots para', date);
    return [];
  },
  createAppointment: async (data: any) => {
    console.log('Stub: createAppointment', data);
    return { success: true };
  }
};

// ── Notificaciones (Twilio/WhatsApp) ─────────────────────────
export const notificationService = {
  sendReminder: async (phone: string, _message: string) => {
    console.log('Stub: Enviar recordatorio a', phone);
    return { success: true };
  }
};

// ── Tracking (Meta CAPI) ─────────────────────────────────────
export const trackingService = {
  trackLead: async (data: any) => {
    console.log('Stub: Meta CAPI trackLead', data);
    return { success: true };
  }
};
