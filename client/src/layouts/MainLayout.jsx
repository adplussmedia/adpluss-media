import { Outlet, useLocation } from 'react-router-dom';
import { useState, useEffect, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Preloader from '../components/Preloader';
import WhatsAppButton from '../components/WhatsAppButton';
import { getSettings } from '../services/api';

gsap.registerPlugin(ScrollTrigger);

export default function MainLayout() {
  const location = useLocation();
  const [loading, setLoading] = useState(true);
  const [whatsapp, setWhatsapp] = useState('919974737469');

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1100);
    getSettings()
      .then((r) => {
        if (r.data?.whatsapp) setWhatsapp(r.data.whatsapp);
      })
      .catch(() => {});
    return () => clearTimeout(timer);
  }, []);

  // Smooth scrolling via Lenis + GSAP ScrollTrigger sync
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({ duration: 1.1, smoothWheel: true, smoothTouch: false, lerp: 0.075, overscroll: false });
    lenis.on('scroll', ScrollTrigger.update);

    const rafCb = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(rafCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(rafCb);
      lenis.destroy();
    };
  }, []);

  // Scroll to top & refresh ScrollTrigger cleanly on navigation (never blanks page)
  useLayoutEffect(() => {
    ScrollTrigger.getAll().forEach((t) => t.kill());
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [location.pathname]);

  if (loading) return <Preloader />;

  return (
    <div className="grain min-h-screen bg-[#050505] text-white flex flex-col">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppButton phone={whatsapp} />
    </div>
  );
}
