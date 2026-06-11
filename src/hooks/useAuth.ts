/**
 * useAuth.ts
 * Hook de autenticación.
 * Mientras backendConfig.auth.enabled === false, devuelve estado neutral.
 */

import { useState } from 'react';
import { backendConfig } from '@/config/backend.config';

export interface AuthState {
  isAuthenticated: boolean;
  user:            null | { email: string; role: string };
  loading:         boolean;
  error:           string | null;
  status:          'disabled' | 'not_configured' | 'idle' | 'authenticated' | 'error';
}

export function useAuth(): AuthState & { signIn: () => void; signOut: () => void } {
  const [state] = useState<AuthState>(() => {
    if (!backendConfig.auth.enabled) {
      return {
        isAuthenticated: false,
        user:    null,
        loading: false,
        error:   null,
        status:  'disabled',
      };
    }
    return {
      isAuthenticated: false,
      user:    null,
      loading: false,
      error:   null,
      status:  'not_configured',
    };
  });

  const signIn = () => {
    if (!backendConfig.auth.enabled) {
      console.info('[Auth] Integración desactivada. Configurar backend.config.ts primero.');
      return;
    }
    // TODO: implementar cuando Supabase esté configurado
  };

  const signOut = () => {
    if (!backendConfig.auth.enabled) return;
    // TODO: implementar cuando Supabase esté configurado
  };

  return { ...state, signIn, signOut };
}
