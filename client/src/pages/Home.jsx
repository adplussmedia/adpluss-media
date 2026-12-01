import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  ChevronDown,
  Clapperboard,
  Lightbulb,
  Play,
  TrendingUp,
} from 'lucide-react';
import GlowOrb from '../components/GlowOrb';
import Marquee from '../components/Marquee';
import SpotlightCard from '../components/SpotlightCard';
import SectionReveal from '../components/SectionReveal';
import LazyImage from '../components/LazyImage';
import usePageTitle from '../hooks/usePageTitle';
import { ServiceIcon } from '../utils/serviceIcon';
import { getServices, getPortfolio, getPackages } from '../services/api';
import {
  fallbackServices,
  fallbackPortfolio,
  fallbackPackages,
  creativeShowcaseItems,
  referenceFaqs,
} from '../data/fallbackData';

gsap.registerPlugin(ScrollTrigger);

const WHY_ADPLUSS = [
  {
    icon: Lightbulb,
    title: 'Strategy First',
    desc: 'We understand your business, market and customers before we plan a single campaign. Marketing without strategy is just expensive noise.',
  },
  {
    icon: Clapperboard,
    title: 'Creative Execution',
    desc: 'Work that people actually remember. We create useful, engaging brand communication — never template filler.',
  },
  {
    icon: BarChart3,
    title: 'Data Driven',
    desc: "Every campaign is measured against real business outcomes. If it can't be tracked, it doesn't ship.",
  },
  {
    icon: TrendingUp,
    title: 'Continuous Growth',
    desc: 'We review, learn and improve every single month. Good marketing compounds — we make sure yours does.',
  },
];

const PROCESS_STEPS = [
  { num: '01', title: 'Discover', desc: 'Understand the business, target audience and objectives.' },
  { num: '02', title: 'Strategize', desc: 'Develop a marketing strategy and channel plan.' },
  { num: '03', title: 'Create', desc: 'Develop advertising campaigns, graphics and landing pages.' },
  { num: '04', title: 'Launch', desc: 'Configure and launch approved campaigns.' },
  { num: '05', title: 'Optimize', desc: 'Review results and improve performance.' },
];

export default function Home() {
  usePageTitle(
    '',
    'AdPluss Media | Digital Marketing & Creative Agency — Google Ads, Meta Ads, SEO, Social Media, Creative & Reels, and Web Development.'
  );

  const [services, setServices] = useState(fallbackServices);
  const [projects, setProjects] = useState(fallbackPortfolio.slice(0, 4));
  const [packages, setPackages] = useState(fallbackPackages.slice(0, 3));
  const [openFaq, setOpenFaq] = useState(0);

  const heroRef = useRef(null);
  const timelineRef = useRef(null);
  const timelineLineRef = useRef(null);

  useEffect(() => {
    getServices()
      .then((r) => {
        if (r.data?.length) setServices(r.data);
      })
      .catch(() => { });
    getPortfolio()
      .then((r) => {
        if (r.data?.length) setProjects(r.data.slice(0, 4));
      })
      .catch(() => { });
    getPackages()
      .then((r) => {
        if (r.data?.length) setPackages(r.data.slice(0, 3));
      })
      .catch(() => { });
  }, []);

  // GSAP Hero headline entrance + Process timeline scroll progress
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      const words = heroRef.current?.querySelectorAll('.hero-reveal');
      if (words?.length) {
        gsap.fromTo(
          words,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.08,
            duration: 0.85,
            ease: 'power3.out',
            clearProps: 'transform',
          }
        );
      }

      if (timelineLineRef.current && timelineRef.current) {
        gsap.fromTo(
          timelineLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            transformOrigin: 'top center',
            ease: 'none',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 75%',
              end: 'bottom 45%',
              scrub: 1,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-[#050505] text-white overflow-x-hidden">
      {/* ══════════ 1. HERO ══════════ */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col justify-between pt-[96px] pb-7 px-4 sm:px-6 overflow-hidden"
      >
        {/* Ambient Radial Glows — use border-radius+opacity trick; no blur() filter */}
        <div
          className="absolute -top-20 right-[5%] w-[560px] h-[560px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at center, rgba(133,0,255,0.18) 0%, rgba(255,128,87,0.08) 50%, transparent 70%)',
            transform: 'translateZ(0)',
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full grid md:grid-cols-12 gap-8 lg:gap-12 items-center my-auto">
          {/* Left Copy */}
          <div className="md:col-span-7">
            <div className="hero-reveal flex items-center gap-4 mb-6 sm:mb-7">
              <span className="eyebrow">Creative Digital Agency</span>
              <a
                href="#what-we-do"
                aria-label="Scroll to services"
                className="w-8 h-8 rounded-full border border-[#302A37] bg-[#111116] flex items-center justify-center text-[#B9B2C2] hover:text-white hover:border-[#C026FF] transition-all"
              >
                <ArrowDown size={14} />
              </a>
            </div>

            <h1 className="hero-reveal font-display font-bold text-[44px] sm:text-[68px] xl:text-[86px] leading-[1.02] tracking-[-0.05em] text-white mb-6 sm:mb-7">
              We Make Brands <br className="hidden sm:block" />
              <span className="gradient-text">Impossible</span> to <br className="hidden sm:block" />
              Ignore.
            </h1>

            <p className="hero-reveal text-[#B9B2C2] text-[15px] sm:text-lg leading-relaxed max-w-xl mb-8 sm:mb-10">
              We help ambitious businesses grow through performance marketing, creative campaigns and powerful digital experiences.
            </p>

            <div className="hero-reveal flex flex-wrap items-center gap-3.5 sm:gap-4">
              <Link
                to="/contact"
                className="group btn-gradient-pill inline-flex items-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full text-sm font-semibold text-white"
              >
                <span>Start a Project</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FF8057]"
                />
              </Link>
              <Link
                to="/portfolio"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 sm:py-4 rounded-full border border-[#302A37] bg-[#111116]/70 text-sm font-semibold text-white hover:border-[#C026FF] hover:bg-[#19151F] transition-all"
              >
                <span>Explore Our Work</span>
                <ArrowUpRight
                  size={16}
                  className="text-[#B9B2C2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C026FF]"
                />
              </Link>
            </div>
          </div>

          {/* Tablet & Desktop Signature Orb (hidden on mobile < 768px) */}
          <div className="hidden md:flex md:col-span-5 justify-end">
            <div className="md:scale-75 lg:scale-100 origin-right">
              <GlowOrb size={420} interactive showRings />
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="relative z-10 max-w-7xl mx-auto w-full pt-6 mt-4 border-t border-[#302A37]/60 flex flex-wrap items-center justify-between gap-4 text-[11px] font-semibold tracking-[0.28em] uppercase text-[#B9B2C2]">
          <span>Strategy / Creativity / Growth</span>
          <a
            href="#what-we-do"
            className="inline-flex items-center gap-2 hover:text-white transition-colors"
          >
            <span>Scroll</span>
            <ArrowDown size={13} className="text-[#C026FF] animate-bounce" />
          </a>
        </div>
      </section>

      {/* ══════════ 2. CAPABILITIES MARQUEE ══════════ */}
      <Marquee />

      {/* ══════════ 3. SERVICES (WHAT WE DO) ══════════ */}
      <section id="what-we-do" className="py-24 sm:py-28 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <SectionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <div className="eyebrow mb-4">What We Do</div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.05em] leading-[1.02] text-white">
                Everything Your Brand <br className="hidden sm:block" />
                Needs to <span className="gradient-text">Grow.</span>
              </h2>
            </div>
            <Link
              to="/services"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#302A37] bg-[#111116] text-xs font-semibold uppercase tracking-[0.18em] text-white hover:border-[#C026FF] transition-all shrink-0 self-start sm:self-auto"
            >
              <span>All Services</span>
              <ArrowUpRight
                size={15}
                className="text-[#B9B2C2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C026FF]"
              />
            </Link>
          </SectionReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <SectionReveal key={s.slug || s._id || s.title} delay={i * 0.05}>
                <SpotlightCard
                  as={Link}
                  to={`/services/${s.slug}`}
                  className="group flex flex-col justify-between p-7 rounded-2xl bg-[#111116] border border-[#302A37] hover:border-[#8500FF]/70 h-full"
                >
                  <div>
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-[#19151F] border border-[#302A37] flex items-center justify-center group-hover:border-[#C026FF]/60 transition-colors">
                        <ServiceIcon icon={s.icon} slug={s.slug} size={21} />
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="text-[#B9B2C2]/60 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#C026FF]"
                      />
                    </div>

                    <h3 className="font-display text-xl font-bold text-white mb-2.5 tracking-[-0.02em] group-hover:text-white">
                      {s.title}
                    </h3>
                    <p className="text-[#B9B2C2] text-sm leading-relaxed mb-6">
                      {s.shortDescription || s.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-5 border-t border-[#302A37]/70">
                    {(s.features || []).slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-center gap-2.5 text-xs text-[#B9B2C2]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8500FF] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 4. WHY BRANDS CHOOSE ADPLUSS ══════════ */}
      <section className="py-24 sm:py-28 px-4 sm:px-6 border-t border-[#302A37]/70 relative overflow-hidden">
        {/* Left peeking ambient orb glow — no blur() filter */}
        <div
          className="hidden lg:block absolute -left-44 top-1/2 -translate-y-1/2 w-[360px] h-[360px] rounded-full pointer-events-none opacity-50"
          style={{
            background:
              'radial-gradient(circle at 60% 45%, rgba(255,128,87,0.28) 0%, rgba(192,38,255,0.2) 38%, rgba(133,0,255,0.1) 65%, transparent 80%)',
            transform: 'translateZ(0)',
          }}
        />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-28">
            <SectionReveal>
              <div className="eyebrow mb-4">Why AdPluss</div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.05em] leading-[1.03] text-white mb-6">
                Why Brands Choose <br />
                <span className="gradient-text">AdPluss.</span>
              </h2>
              <p className="text-[#B9B2C2] text-base leading-relaxed mb-8 max-w-md">
                Strategy without execution stays on slides. Creative without strategy burns budget. We unite both under measurable revenue goals.
              </p>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#302A37] bg-[#111116] text-xs font-semibold uppercase tracking-[0.18em] text-white hover:border-[#C026FF] transition-all"
              >
                <span>Our Approach</span>
                <ArrowUpRight
                  size={15}
                  className="text-[#B9B2C2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C026FF]"
                />
              </Link>
            </SectionReveal>
          </div>

          <div className="lg:col-span-7 space-y-5">
            {WHY_ADPLUSS.map(({ icon: Icon, title, desc }, i) => (
              <SectionReveal key={title} delay={i * 0.08}>
                <SpotlightCard className="p-7 rounded-2xl bg-[#111116] border border-[#302A37] hover:border-[#8500FF]/60 flex items-start gap-5">
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-white shrink-0 shadow-[0_0_24px_rgba(133,0,255,0.4)]">
                    <Icon size={20} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold text-white mb-2">{title}</h3>
                    <p className="text-[#B9B2C2] text-sm leading-relaxed">{desc}</p>
                  </div>
                </SpotlightCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 5. PROCESS (HOW WE WORK — 01 TO 05 TIMELINE) ══════════ */}
      <section className="py-24 sm:py-28 px-4 sm:px-6 border-t border-[#302A37]/70">
        <div className="max-w-5xl mx-auto">
          <SectionReveal className="text-center mb-16">
            <div className="eyebrow mb-4">How We Work</div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.05em] text-white">
              From Idea to <span className="gradient-text">Impact.</span>
            </h2>
          </SectionReveal>

          <div ref={timelineRef} className="relative">
            {/* Static track */}
            <div className="hidden md:block absolute left-1/2 top-2 bottom-2 w-px -translate-x-1/2 bg-[#302A37]" />
            {/* Scroll-scrubbed gradient progress line */}
            <div
              ref={timelineLineRef}
              className="hidden md:block absolute left-1/2 top-2 bottom-2 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#8500FF] via-[#C026FF] to-[#FF8057]"
            />

            <div className="space-y-10 md:space-y-12">
              {PROCESS_STEPS.map(({ num, title, desc }, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <SectionReveal key={num} delay={i * 0.06}>
                    <div className="relative grid md:grid-cols-2 gap-6 md:gap-12 items-center">
                      {/* Center Node Dot */}
                      <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#8500FF] border-4 border-[#050505] shadow-[0_0_20px_#C026FF] z-10" />

                      <div className={isLeft ? 'md:text-right md:pr-8' : 'md:col-start-2 md:pl-8'}>
                        <SpotlightCard className="p-7 rounded-2xl bg-[#111116] border border-[#302A37] hover:border-[#8500FF]/60">
                          <div
                            className={`flex items-center gap-4 mb-3 ${isLeft ? 'md:flex-row-reverse' : ''
                              }`}
                          >
                            <span
                              className="font-display text-4xl font-bold leading-none select-none"
                              style={{
                                WebkitTextStroke: '1px rgba(192,38,255,0.65)',
                                color: 'transparent',
                              }}
                            >
                              {num}
                            </span>
                            <h3 className="font-display text-xl font-bold text-white">{title}</h3>
                          </div>
                          <p className="text-[#B9B2C2] text-sm leading-relaxed">{desc}</p>
                        </SpotlightCard>
                      </div>
                    </div>
                  </SectionReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════ 6. SELECTED WORK ══════════ */}
      <section className="py-24 sm:py-28 px-4 sm:px-6 border-t border-[#302A37]/70">
        <div className="max-w-7xl mx-auto">
          <SectionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <div className="eyebrow mb-4">Selected Work</div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.05em] text-white">
                Our Selected <span className="gradient-text">Work.</span>
              </h2>
            </div>
            <Link
              to="/portfolio"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#302A37] bg-[#111116] text-xs font-semibold uppercase tracking-[0.18em] text-white hover:border-[#C026FF] transition-all shrink-0 self-start sm:self-auto"
            >
              <span>View All Work</span>
              <ArrowUpRight
                size={15}
                className="text-[#B9B2C2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C026FF]"
              />
            </Link>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-7">
            {projects.map((p, i) => (
              <SectionReveal key={p.slug || p.title} delay={0}>
                <Link
                  to={`/portfolio/${p.slug}`}
                  className="group block rounded-2xl overflow-hidden bg-[#111116] border border-[#302A37] hover:border-[#8500FF]/70 transition-colors duration-300"
                >
                  <div className="img-card-wrap relative h-72 sm:h-80 overflow-hidden bg-[#19151F]">
                    {p.thumbnail ? (
                      <LazyImage
                        src={p.thumbnail}
                        alt={p.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full gradient-bg opacity-25" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/25 to-transparent pointer-events-none" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#050505]/90 border border-[#302A37] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B9B2C2]">
                      {p.badge || 'CONCEPT'}
                    </span>
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#050505]/90 border border-[#302A37] flex items-center justify-center text-white group-hover:border-[#C026FF] transition-colors duration-300">
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C026FF]"
                      />
                    </div>
                  </div>
                  <div className="p-7 flex items-end justify-between gap-4">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C026FF] mb-1.5">
                        {p.category}
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white mb-1">{p.title}</h3>
                      <p className="text-sm text-[#B9B2C2]">{p.results}</p>
                    </div>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 7. CREATIVE SHOWCASE ══════════ */}
      <section className="py-24 sm:py-28 px-4 sm:px-6 border-t border-[#302A37]/70">
        <div className="max-w-7xl mx-auto">
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div>
              <div className="eyebrow mb-4">Creative Showcase</div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.05em] text-white">
                Made to be <span className="gradient-text">Remembered.</span>
              </h2>
            </div>
            <p className="text-[#B9B2C2] text-sm sm:text-base max-w-md">
              Reels, ad creatives, motion graphics and brand visuals from the studio floor.
            </p>
          </SectionReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {creativeShowcaseItems.map((item, i) => (
              <SectionReveal key={item.title} delay={0}>
                <Link
                  to="/services/creative"
                  className="img-card-wrap group relative block h-72 rounded-2xl overflow-hidden border border-[#302A37] bg-[#111116] hover:border-[#C026FF]/70 transition-colors"
                >
                  <LazyImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/30 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-12 h-12 rounded-full bg-[#050505]/90 border border-white/25 flex items-center justify-center text-white">
                      <Play size={17} fill="currentColor" className="ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-[#FF8057] font-semibold mb-1">
                        {item.category}
                      </div>
                      <div className="font-display text-xl font-bold text-white">{item.title}</div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-white/70 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#C026FF]"
                    />
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ 8. PRICING ══════════ */}
      <section className="py-24 sm:py-28 px-4 sm:px-6 border-t border-[#302A37]/70">
        <div className="max-w-7xl mx-auto">
          <SectionReveal className="text-center max-w-2xl mx-auto mb-16">
            <div className="eyebrow mb-4">Pricing</div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.05em] text-white mb-4">
              Plans That Scale <span className="gradient-text">With You.</span>
            </h2>
            <p className="text-[#B9B2C2] text-sm sm:text-base">
              Ad spend is never included — you pay platforms directly and keep full control.
            </p>
          </SectionReveal>

          <div className="grid lg:grid-cols-3 gap-7 items-stretch">
            {packages.map((pkg, i) => {
              const priceLabel =
                pkg.priceDisplay || (pkg.price ? `₹${pkg.price.toLocaleString()}` : 'Custom');
              const billingLabel =
                pkg.billingType === 'monthly'
                  ? '/month'
                  : pkg.billingType === 'yearly'
                    ? '/year'
                    : '';
              const ctaText =
                pkg.ctaLabel ||
                (pkg.name?.includes('Starter')
                  ? 'Start Growing'
                  : pkg.isPopular
                    ? 'Book a Consultation'
                    : 'Partner With Us');

              return (
                <SectionReveal key={pkg._id || pkg.name} delay={i * 0.08}>
                  <SpotlightCard
                    className={`relative p-8 rounded-3xl border h-full flex flex-col justify-between ${pkg.isPopular
                      ? 'bg-[#19151F] border-[#8500FF] shadow-[0_0_60px_rgba(133,0,255,0.22)]'
                      : 'bg-[#111116] border-[#302A37] hover:border-[#8500FF]/60'
                      }`}
                  >
                    {pkg.isPopular && (
                      <>
                        <div className="absolute top-0 left-8 right-8 h-[2px] gradient-bg rounded-full" />
                        <span className="inline-block self-start px-3 py-1 rounded-full bg-gradient-to-r from-[#8500FF] to-[#C026FF] text-white text-[10px] font-bold tracking-[0.2em] uppercase mb-5">
                          Most Popular
                        </span>
                      </>
                    )}

                    <div>
                      <h3 className="font-display text-2xl font-bold text-white mb-2">{pkg.name}</h3>
                      <p className="text-[#B9B2C2] text-sm mb-6">{pkg.description}</p>

                      <div className="flex items-baseline gap-1.5 mb-7 pb-7 border-b border-[#302A37]">
                        <span className="font-display text-4xl font-bold text-white">{priceLabel}</span>
                        {billingLabel && (
                          <span className="text-[#B9B2C2] text-sm">{billingLabel}</span>
                        )}
                      </div>

                      <ul className="space-y-3.5 mb-8">
                        {(pkg.features || []).map((feat) => (
                          <li key={feat} className="flex items-start gap-3 text-sm text-[#B9B2C2]">
                            <ArrowRight size={15} className="text-[#C026FF] mt-0.5 shrink-0" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href="#start-a-project"
                      className={`group flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-semibold transition-all ${pkg.isPopular
                        ? 'btn-gradient-pill text-white'
                        : 'border border-[#302A37] bg-[#050505] text-white hover:border-[#C026FF]'
                        }`}
                    >
                      <span>{ctaText}</span>
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </a>
                  </SpotlightCard>
                </SectionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ 9. FAQ ══════════ */}
      <section className="py-24 sm:py-28 px-4 sm:px-6 border-t border-[#302A37]/70">
        <div className="max-w-4xl mx-auto">
          <SectionReveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
            <div>
              <div className="eyebrow mb-4">FAQ</div>
              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.05em] text-white">
                Questions, <span className="gradient-text">Answered.</span>
              </h2>
            </div>
            <a
              href="#start-a-project"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#302A37] bg-[#111116] text-xs font-semibold uppercase tracking-[0.18em] text-white hover:border-[#C026FF] transition-all shrink-0 self-start sm:self-auto"
            >
              <span>Ask a Question</span>
              <ArrowUpRight size={14} className="text-[#C026FF]" />
            </a>
          </SectionReveal>

          <div className="space-y-3.5">
            {referenceFaqs.map(({ q, a }, i) => {
              const isOpen = openFaq === i;
              return (
                <div
                  key={q}
                  className={`rounded-2xl border transition-colors ${isOpen ? 'bg-[#19151F]/70 border-[#8500FF]/60' : 'bg-[#111116] border-[#302A37]'
                    }`}
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? -1 : i)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <span className="font-display text-base sm:text-lg font-semibold text-white">
                      {q}
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[#FF8057]' : 'text-[#B9B2C2]'
                        }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6 pt-1 text-[#B9B2C2] text-sm leading-relaxed">
                          {a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ══════════ 10. MID-PAGE CTA BANNER ══════════ */}
      <section className="py-24 sm:py-28 px-4 sm:px-6 border-t border-[#302A37]/70 relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at center, rgba(133,0,255,0.2), rgba(255,128,87,0.08) 45%, transparent 72%)',
          }}
        />
        <div className="relative max-w-3xl mx-auto text-center">
          <SectionReveal>
            <h2 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.05em] text-white mb-5">
              Ready to Grow Your <span className="gradient-text">Business?</span>
            </h2>
            <p className="text-[#B9B2C2] text-base sm:text-lg mb-9">
              Let&apos;s create a smarter digital strategy for your brand.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="#start-a-project"
                className="group btn-gradient-pill inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-sm font-semibold text-white"
              >
                <span>Start Your Project</span>
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </a>
              <a
                href="https://wa.me/919974737469"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 px-8 py-4 rounded-full border border-[#302A37] bg-[#111116] text-sm font-semibold text-white hover:border-[#C026FF] transition-all"
              >
                <span>WhatsApp Us</span>
                <ArrowUpRight
                  size={16}
                  className="text-[#B9B2C2] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C026FF]"
                />
              </a>
            </div>
          </SectionReveal>
        </div>
      </section>
    </div>
  );
}
