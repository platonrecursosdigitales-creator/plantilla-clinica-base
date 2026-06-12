import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function AnalyticsProvider({ children }: { children: React.ReactNode }) {
  const location = useLocation();

  useEffect(() => {
    // This is where Meta Pixel and Google Analytics pageviews will be tracked
    // using the routes to simulate pageviews on this SPA
    if (typeof window !== 'undefined' && (window as any).fbq) {
      (window as any).fbq('track', 'PageView');
    }
  }, [location.pathname]);

  return <>{children}</>;
}
