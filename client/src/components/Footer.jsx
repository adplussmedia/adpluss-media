import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';
import { getSettings } from '../services/api';
import Logo from './Logo';

const InstagramIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const LinkedinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const FacebookIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  const [settings, setSettings] = useState({
    agencyName: 'AdPluss Media',
    email: 'adplussmedia@gmail.com',
    phone: '+91 9081430119',
    address: 'Ahmedabad, India',
    instagram: 'https://www.instagram.com/adplussmedia?hvrq=MTF1d2IwNjk2OHF1Nw%3D%3D',
    linkedin: '#',
    facebook: 'https://www.facebook.com/share/1N425Y4KuZ/',
  });

  useEffect(() => {
    getSettings()
      .then((r) => {
        if (r.data) setSettings((prev) => ({ ...prev, ...r.data }));
      })
      .catch(() => {});
  }, []);

  const socials = [
    { Icon: InstagramIcon, href: settings.instagram || '#', label: 'Instagram' },
    { Icon: LinkedinIcon, href: settings.linkedin || '#', label: 'LinkedIn' },
    { Icon: FacebookIcon, href: settings.facebook || '#', label: 'Facebook' },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050505] border-t border-[#302A37] pt-16 pb-10 relative overflow-hidden">
      {/* Subtle Ambient Glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[780px] h-[280px] pointer-events-none"
        style={{
          background:
            'radial-gradient(circle at center, rgba(133,0,255,0.14), rgba(255,128,87,0.06) 55%, transparent 75%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
        {/* Giant Signature Wordmark */}
        <div className="pb-12 mb-12 border-b border-[#302A37]/80 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="font-display font-bold tracking-[-0.05em] leading-none text-[54px] sm:text-[92px] lg:text-[128px] text-white select-none">
            ADPLUSS<span className="gradient-text">.</span>
          </div>
          <p className="text-[#B9B2C2] text-sm max-w-xs leading-relaxed">
            Strategy, creativity &amp; performance growth for ambitious brands ready to stand out.
          </p>
        </div>

        {/* 4-Column Navigation & Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand Summary */}
          <div>
            <div className="mb-4">
              <Logo size="md" linkTo="/" />
            </div>
            <p className="text-[#B9B2C2] text-sm leading-relaxed mb-6">
              Creative digital marketing agency engineering demand, creative distinction, and measurable business growth.
            </p>
            <div className="flex items-center gap-3">
              {socials.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  target={href !== '#' ? '_blank' : undefined}
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-[#111116] border border-[#302A37] flex items-center justify-center text-[#B9B2C2] hover:text-white hover:border-[#C026FF] hover:shadow-[0_0_18px_rgba(192,38,255,0.35)] transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* EXPLORE */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.25em] uppercase text-[#B9B2C2] mb-5">
              Explore
            </h4>
            <ul className="space-y-3">
              {[
                ['Home', '/'],
                ['Services', '/services'],
                ['Work', '/portfolio'],
                ['About', '/about'],
                ['Insights', '/blog'],
                ['Pricing', '/pricing'],
                ['Contact', '/contact'],
              ].map(([label, href]) => (
                <li key={label}>
                  <Link
                    to={href}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#B9B2C2] hover:text-white transition-colors"
                  >
                    <span>{label}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 text-[#C026FF]"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SERVICES */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.25em] uppercase text-[#B9B2C2] mb-5">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                ['Google Ads', '/services/google-ads'],
                ['Meta Ads', '/services/meta-ads'],
                ['SEO', '/services/seo'],
                ['Social Media Marketing', '/services/social-media'],
                ['Creative & Reels', '/services/creative'],
                ['Web Development', '/services/web-development'],
                ['Branding & Strategy', '/services/branding'],
              ].map(([label, path]) => (
                <li key={label}>
                  <Link
                    to={path}
                    className="group inline-flex items-center gap-1.5 text-sm text-[#B9B2C2] hover:text-white transition-colors"
                  >
                    <span>{label}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0 text-[#C026FF]"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="text-xs font-semibold tracking-[0.25em] uppercase text-[#B9B2C2] mb-5">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-[#B9B2C2]">
                <Mail size={16} className="mt-0.5 text-[#C026FF] shrink-0" />
                <a
                  href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(settings.email)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors break-all"
                >
                  {settings.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#B9B2C2]">
                <Phone size={16} className="mt-0.5 text-[#C026FF] shrink-0" />
                <a
                  href={`https://wa.me/${(settings.whatsapp || settings.phone || '919081430119').replace(/\D/g, '')}?text=${encodeURIComponent("Hi AdPluss Media! I'd like to discuss a digital marketing project.")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  {settings.phone}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-[#B9B2C2]">
                <MapPin size={16} className="mt-0.5 text-[#FF8057] shrink-0" />
                <span>{settings.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-[#302A37] pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B9B2C2]">
          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="w-9 h-9 rounded-full bg-[#111116] border border-[#302A37] flex items-center justify-center text-[#B9B2C2] hover:text-white hover:border-[#C026FF] transition-all cursor-pointer"
            >
              <ArrowUp size={15} />
            </button>
            <p>© {new Date().getFullYear()} {settings.agencyName}. All rights reserved.</p>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
            <Link to="/admin/login" className="text-[#C026FF] hover:text-[#FF8057] transition-colors font-medium">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
