import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function CountUp({ end, suffix = '', prefix = '', className = '', duration = 1.6 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const target = parseFloat(end);
    if (Number.isNaN(target)) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.textContent = `${prefix}${Number.isInteger(target) ? target.toLocaleString() : target.toFixed(1)}${suffix}`;
      return;
    }

    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: target,
      duration,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 90%',
        once: true,
      },
      onUpdate: () => {
        const formatted = Number.isInteger(target)
          ? Math.round(obj.val).toLocaleString()
          : obj.val.toFixed(1);
        el.textContent = `${prefix}${formatted}${suffix}`;
      },
    });
    return () => tween.kill();
  }, [end, suffix, prefix, duration]);

  return (
    <span ref={ref} className={className}>
      {prefix}0{suffix}
    </span>
  );
}
