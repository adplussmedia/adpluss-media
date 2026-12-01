import { useRef } from 'react';
import gsap from 'gsap';

export default function MagneticButton({ children, className = '', strength = 0.25, as: Tag = 'div' }) {
  const ref = useRef(null);

  const handleMove = (e) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    gsap.to(el, { x: dx, y: dy, duration: 0.35, ease: 'power2.out' });
  };

  const handleLeave = () => {
    if (!ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.5)' });
  };

  return (
    <Tag ref={ref} onMouseMove={handleMove} onMouseLeave={handleLeave} className={`inline-block ${className}`}>
      {children}
    </Tag>
  );
}
