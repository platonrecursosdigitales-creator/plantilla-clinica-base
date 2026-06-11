/**
 * auth.service.ts
 * Servicio de autenticación con Google OAuth vía Supabase.
 * Inactivo mientras backendConfig.auth.enabled === false.
 */

import { backendConfig } from '@/config/backend.config';

export type AuthStatus = 'disabled' | 'not_configured' | 'idle' | 'authenticated' | 'error';

class AuthService {
  getStatus(): AuthStatus {
    if (!backendConfig.auth.enabled) return 'disabled';
    if (!backendConfig.supabase.url) return 'not_configured';
    return 'idle';
  }

  async signInWithGoogle(): Promise<{ error: string | null }> {
    if (!backendConfig.auth.enabled) {
      return { error: 'Integración de auth desactivada. Ver backend.config.ts' };
    }
    // TODO: implementar con supabase.auth.signInWithOAuth({ provider: 'google', ... })
    return { error: 'No implementado aún' };
  }

  async signOut(): Promise<void> {
    if (!backendConfig.auth.enabled) return;
    // TODO: implementar con supabase.auth.signOut()
  }

  async getSession() {
    if (!backendConfig.auth.enabled) return null;
    // TODO: implementar con supabase.auth.getSession()
    return null;
  }
}

export const authService = new AuthService();
