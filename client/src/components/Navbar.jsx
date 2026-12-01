import { useState, useEffect } from 'react';
import { NavLink, useLocation, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import Logo from './Logo';

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Work', matchPrefix: '/work' },
  { to: '/about', label: 'About' },
  { to: '/blog', label: 'Insights', matchPrefix: '/insights' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 h-[77px] flex items-center transition-colors duration-300 border-b ${
          scrolled && !menuOpen
            ? 'bg-[#050505]/95 border-[#302A37] shadow-[0_10px_40px_rgba(0,0,0,0.55)]'
            : 'bg-transparent border-transparent'
        }`}
      >
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 flex items-center justify-between">
        {/* Left Brand Logo */}
        <Logo size="sm" linkTo="/" />

        {/* Center Nav Links with Bottom Border Indicator */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map(({ to, label, end, matchPrefix }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => {
                const active = isActive || (matchPrefix && location.pathname.startsWith(matchPrefix));
                return `relative py-2 text-[14px] font-medium transition-colors duration-200 ${
                  active ? 'text-white' : 'text-[#B9B2C2] hover:text-white'
                }`;
              }}
            >
              {({ isActive }) => {
                const active = isActive || (matchPrefix && location.pathname.startsWith(matchPrefix));
                return (
                  <>
                    <span>{label}</span>
                    {active && (
                      <motion.span
                        layoutId="navBottomLine"
                        className="absolute left-0 right-0 bottom-0 h-[2px] rounded-full bg-gradient-to-r from-[#8500FF] via-[#C026FF] to-[#FF8057]"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                  </>
                );
              }}
            </NavLink>
          ))}
        </nav>

        {/* Right CTA Pill */}
        <div className="hidden md:flex items-center">
          <Link
            to="/contact"
            className="group btn-gradient-pill inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[13px] font-semibold text-white"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF8057]"
            />
          </Link>
        </div>

        {/* Mobile Circular Toggle */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden w-10 h-10 rounded-full border border-[#302A37] bg-[#111116]/75 flex items-center justify-center text-white hover:border-[#C026FF] transition-colors cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>

    {/* Full-Screen Mobile Drawer */}
    <AnimatePresence>
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="md:hidden fixed inset-0 z-40 bg-[#050505] flex flex-col items-center justify-center px-6 pt-[77px]"
        >
          {/* Subtle ambient radial glow matching reference */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(133,0,255,0.16) 0%, transparent 65%)',
            }}
          />

          <nav className="relative z-10 flex flex-col items-center gap-5 text-center">
            {links.map(({ to, label, end, matchPrefix }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) => {
                  const active = isActive || (matchPrefix && location.pathname.startsWith(matchPrefix));
                  return `font-display text-3xl font-bold tracking-tight transition-colors duration-200 ${
                    active ? 'gradient-text' : 'text-white hover:text-[#C026FF]'
                  }`;
                }}
              >
                {label}
              </NavLink>
            ))}

            <div className="pt-4">
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="group btn-gradient-pill inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm font-semibold text-white"
              >
                <span>Let&apos;s Talk</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
    </>
  );
}
