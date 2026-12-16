"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";

interface FadeInProps {
  children: ReactNode;
  delayMs?: number;
  threshold?: number;
  className?: string;
}

/**
 * Progressive-enhancement scroll reveal boundary.
 * Content remains visible by default during SSR and under reduced-motion preferences;
 * off-screen elements are marked pending on mount and revealed on the compositor thread.
 */
export default function FadeIn({
  children,
  delayMs = 0,
  threshold = 0.12,
  className = "",
}: FadeInProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const rect = el.getBoundingClientRect();
    const isAlreadyInView = rect.top < window.innerHeight * 0.92;
    if (isAlreadyInView) {
      el.dataset.revealState = "visible";
      return;
    }

    el.dataset.revealState = "pending";

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.dataset.revealState = "visible";
            observer.unobserve(el);
          }
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const style =
    delayMs > 0
      ? ({ "--reveal-delay": `${delayMs}ms` } as CSSProperties)
      : undefined;

  return (
    <div
      ref={containerRef}
      data-reveal="true"
      className={className}
      style={style}
    >
      {children}
    </div>
  );
}
