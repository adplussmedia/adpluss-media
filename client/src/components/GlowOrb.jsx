import { useRef, useEffect } from 'react';

/**
 * GlowOrb — GPU-composited sphere with orbital rings.
 * Mouse parallax only runs RAF while visible and settling (zero idle CPU/GPU cost).
 */
export default function GlowOrb({ size = 440, className = '', interactive = true, showRings = true }) {
  const wrapRef = useRef(null);
  const sphereRef = useRef(null);

  useEffect(() => {
    if (!interactive || !sphereRef.current || !wrapRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = null;
    let isVisible = true;
    let tx = 0, ty = 0;
    let cx = 0, cy = 0;

    const tick = () => {
      raf = null;
      if (!isVisible || !sphereRef.current) return;

      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      sphereRef.current.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;

      if (Math.abs(tx - cx) > 0.05 || Math.abs(ty - cy) > 0.05) {
        raf = requestAnimationFrame(tick);
      }
    };

    const scheduleTick = () => {
      if (!raf && isVisible) {
        raf = requestAnimationFrame(tick);
      }
    };

    const handleMove = (e) => {
      tx = (e.clientX / window.innerWidth - 0.5) * 20;
      ty = (e.clientY / window.innerHeight - 0.5) * 20;
      scheduleTick();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (!isVisible && raf) {
          cancelAnimationFrame(raf);
          raf = null;
        }
      },
      { threshold: 0 }
    );

    observer.observe(wrapRef.current);
    window.addEventListener('pointermove', handleMove, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('pointermove', handleMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [interactive]);

  return (
    <div
      ref={wrapRef}
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size, maxWidth: '88vw', maxHeight: '88vw' }}
    >
      {/* Ambient Halo — soft radial gradient without expensive CSS blur filter */}
      <div
        className="absolute -inset-16 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, rgba(133,0,255,0.22) 0%, rgba(255,128,87,0.10) 42%, transparent 70%)',
        }}
      />

      {/* Orbital Rings */}
      {showRings && (
        <>
          <div className="absolute -inset-6 rounded-full border border-[#302A37]/60 animate-spin-slow pointer-events-none">
            <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#C026FF] shadow-[0_0_12px_#C026FF]" />
          </div>
          <div className="absolute -inset-16 rounded-full border border-[#302A37]/30 animate-spin-slow-reverse pointer-events-none">
            <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FF8057] shadow-[0_0_10px_#FF8057]" />
          </div>
          <div className="absolute -inset-24 rounded-full border border-[#302A37]/20 pointer-events-none" />
        </>
      )}

      {/* Gradient Sphere */}
      <div className="relative w-full h-full animate-float-y">
        <div
          ref={sphereRef}
          className="w-full h-full rounded-full relative overflow-hidden"
          style={{
            background:
              'radial-gradient(circle at 35% 30%, #FF8057 0%, #C026FF 38%, #8500FF 65%, #19052B 90%, #050505 100%)',
            boxShadow:
              '0 0 70px rgba(133,0,255,0.42), 0 0 130px rgba(192,38,255,0.18), inset -25px -25px 60px rgba(5,5,5,0.75)',
          }}
        >
          {/* Specular highlight */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 38% 32%, rgba(255,255,255,0.26), transparent 45%)',
            }}
          />
        </div>
      </div>
    </div>
  );
}
