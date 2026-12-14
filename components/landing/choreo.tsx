"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";

type ChoreoSectionProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

/**
 * Coordinates a single scroll-triggered entrance wave for a below-the-fold
 * section. Only arms elements that start below the viewport so SSR and
 * initial paint never flash, and reveals immediately under reduced motion.
 */
export function ChoreoSection({ children, className, id }: ChoreoSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const [armed, setArmed] = useState(false);
  const [shown, setShown] = useState(false);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(true);
      return;
    }
    const top = el.getBoundingClientRect().top;
    if (top <= window.innerHeight * 0.92) {
      setShown(true);
      return;
    }
    setArmed(true);
  }, []);

  useEffect(() => {
    if (!armed || shown) return;
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        setShown(true);
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [armed, shown]);

  return (
    <section
      ref={ref}
      id={id}
      data-choreo-armed={armed || undefined}
      data-choreo-in={shown || undefined}
      className={className}
    >
      {children}
    </section>
  );
}
