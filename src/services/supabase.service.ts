/**
 * supabase.service.ts
 * Cliente de Supabase. Devuelve null si está desactivado.
 * No instala @supabase/supabase-js hasta que se active.
 */

import { backendConfig } from '@/config/backend.config';

/** Placeholder type - instalar @supabase/supabase-js cuando se active */
type SupabaseClient = unknown;

class SupabaseService {
  private client: SupabaseClient | null = null;

  getClient(): SupabaseClient | null {
    if (!backendConfig.supabase.enabled) {
      return null;
    }
    if (!backendConfig.supabase.url || !backendConfig.supabase.publishableKey) {
      console.warn('[Supabase] URL o clave no configuradas. Ver .env.example');
      return null;
    }
    // TODO: descomentar cuando se instale @supabase/supabase-js
    // if (!this.client) {
    //   const { createClient } = await import('@supabase/supabase-js');
    //   this.client = createClient(backendConfig.supabase.url, backendConfig.supabase.publishableKey);
    // }
    return this.client;
  }

  isEnabled(): boolean {
    return backendConfig.supabase.enabled;
  }
}

export const supabaseService = new SupabaseService();
