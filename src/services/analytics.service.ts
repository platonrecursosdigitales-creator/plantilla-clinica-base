/**
 * analytics.service.ts
 * Servicio de analítica. No carga scripts si está desactivado.
 * No usa IDs del sitio original.
 */

import { integrationsConfig, type AnalyticsEvent } from '@/config/integrations.config';

class AnalyticsService {
  private initialized = false;

  init(): void {
    if (this.initialized) return;
    if (!integrationsConfig.consent.analytics) return;
    if (!integrationsConfig.googleTagManager.enabled && !integrationsConfig.googleAnalytics.enabled) return;

    // GTM — solo si está habilitado y tiene ID
    if (
      integrationsConfig.googleTagManager.enabled &&
      integrationsConfig.googleTagManager.containerId
    ) {
      this.loadGTM(integrationsConfig.googleTagManager.containerId);
    }

    this.initialized = true;
  }

  track(event: AnalyticsEvent, params?: Record<string, string | number | boolean>): void {
    if (!integrationsConfig.consent.analytics) return;
    if (!this.initialized) return;

    // NO enviar datos médicos, personales o sensibles
    // No enviar: nombres, teléfonos, correos, diagnósticos
    if (typeof window !== 'undefined' && 'dataLayer' in window) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      (window as any).dataLayer?.push({ event, ...params });
    }
  }

  private loadGTM(containerId: string): void {
    if (!containerId || containerId.includes('GTM-KDRBF') || containerId.includes('GTM-52M2')) {
      console.warn('[Analytics] ID de GTM inválido o pertenece al sitio original. Saliendo.');
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const w = window as any;
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });

    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtm.js?id=${containerId}`;
    document.head.appendChild(script);
  }
}

export const analyticsService = new AnalyticsService();
