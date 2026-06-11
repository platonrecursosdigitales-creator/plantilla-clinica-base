/**
 * useScrollAnimation.ts
 * Hook para revelar elementos al hacer scroll usando IntersectionObserver.
 * No depende de AOS ni jQuery.
 * Respeta prefers-reduced-motion.
 *
 * Uso:
 *   const ref = useScrollAnimation<HTMLDivElement>();
 *   <div ref={ref} className="anim-fade-up">...</div>
 */

import { useEffect, useRef } from 'react';

interface ScrollAnimationOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

export function useScrollAnimation<T extends HTMLElement>(
  options: ScrollAnimationOptions = {},
): React.RefObject<T> {
  const {
    threshold  = 0.15,
    rootMargin = '0px 0px -60px 0px',
    once       = true,
  } = options;

  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Si el usuario prefiere movimiento reducido, mostrar inmediatamente
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReduced) {
      el.querySelectorAll<HTMLElement>(
        '.anim-fade-up, .anim-fade-in, .anim-slide-left, .anim-slide-right, .anim-scale-in',
      ).forEach((child) => child.classList.add('anim-visible'));
      return;
    }

    const targets = el.querySelectorAll<HTMLElement>(
      '.anim-fade-up, .anim-fade-in, .anim-slide-left, .anim-slide-right, .anim-scale-in',
    );

    if (targets.length === 0) {
      // El propio elemento es el objetivo
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            el.classList.add('anim-visible');
            if (once) observer.unobserve(el);
          } else if (!once) {
            el.classList.remove('anim-visible');
          }
        },
        { threshold, rootMargin },
      );
      observer.observe(el);
      return () => observer.disconnect();
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('anim-visible');
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            entry.target.classList.remove('anim-visible');
          }
        });
      },
      { threshold, rootMargin },
    );

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return ref;
}

/** Hook simple para un solo elemento */
export function useRevealOnScroll(options: ScrollAnimationOptions = {}) {
  const { threshold = 0.2, rootMargin = '0px 0px -60px 0px', once = true } = options;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) { el.classList.add('anim-visible'); return; }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add('anim-visible');
          if (once) observer.unobserve(el);
        } else if (!once) {
          el.classList.remove('anim-visible');
        }
      },
      { threshold, rootMargin },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, rootMargin, once]);

  return ref;
}
