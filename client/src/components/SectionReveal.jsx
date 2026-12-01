import { useRef, useEffect, useState } from 'react';

/**
 * SectionReveal — lightweight CSS-only fade-up reveal.
 * Uses a single IntersectionObserver per instance (no GSAP/Framer overhead).
 * Respects prefers-reduced-motion.
 */
export default function SectionReveal({
  children,
  className = '',
  delay = 0,
  y = 24,
  duration = 0.55,
  amount = 0.05,
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  const reduced = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  useEffect(() => {
    if (reduced) { setVisible(true); return; }
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: amount }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [amount, reduced]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'none' : `translateY(${y}px)`,
        transition: reduced
          ? 'none'
          : `opacity ${duration}s cubic-bezier(0.22,1,0.36,1) ${delay}s, transform ${duration}s cubic-bezier(0.22,1,0.36,1) ${delay}s`,
        willChange: visible ? 'auto' : 'opacity, transform',
      }}
    >
      {children}
    </div>
  );
}
