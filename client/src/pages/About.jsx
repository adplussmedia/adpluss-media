import { Link } from 'react-router-dom';
import { ArrowUpRight, BarChart3, Clapperboard, Lightbulb, TrendingUp } from 'lucide-react';
import SectionReveal from '../components/SectionReveal';
import SpotlightCard from '../components/SpotlightCard';
import usePageTitle from '../hooks/usePageTitle';

const PILLARS = [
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

const WORKFLOW = [
  { num: '01', title: 'Discover', desc: 'Understand the business, target audience and objectives.' },
  { num: '02', title: 'Strategize', desc: 'Develop a marketing strategy and channel plan.' },
  { num: '03', title: 'Create', desc: 'Develop advertising campaigns, graphics and landing pages.' },
  { num: '04', title: 'Launch', desc: 'Configure and launch approved campaigns.' },
  { num: '05', title: 'Optimize', desc: 'Review results and improve performance.' },
];

export default function About() {
  usePageTitle(
    'About',
    'Learn about AdPluss Media — our approach, strategy-first philosophy, and creative digital growth team in Ahmedabad, India.'
  );

  return (
    <div className="pt-[77px] bg-[#050505] text-white min-h-screen">
      {/* Hero */}
      <section className="py-24 px-4 sm:px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12 items-center">
          <SectionReveal className="lg:col-span-7">
            <div className="eyebrow mb-4">About AdPluss</div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.05em] leading-[1.02] text-white mb-6">
              Why Brands Choose <span className="gradient-text">AdPluss.</span>
            </h1>
            <p className="text-[#B9B2C2] text-base sm:text-lg leading-relaxed mb-8 max-w-2xl">
              Based in Ahmedabad, India and working with ambitious brands everywhere, AdPluss Media blends performance advertising, search authority, high-craft Reels creative, and modern web engineering into one cohesive growth partner.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="group btn-gradient-pill inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-sm font-semibold text-white"
              >
                <span>Start a Project</span>
                <ArrowUpRight size={15} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                to="/portfolio"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-[#302A37] bg-[#111116] text-sm font-semibold text-white hover:border-[#C026FF] transition-all"
              >
                Explore Our Work
              </Link>
            </div>
          </SectionReveal>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] flex items-center justify-center select-none">
              {/* Ambient Radial Halo */}
              <div
                className="absolute -inset-10 rounded-full pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at center, rgba(133,0,255,0.32) 0%, rgba(255,128,87,0.14) 45%, transparent 70%)',
                }}
              />

              {/* Orbital Rings */}
              <div className="absolute -inset-4 rounded-full border border-[#302A37]/60 animate-spin-slow pointer-events-none">
                <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-[#C026FF] shadow-[0_0_12px_#C026FF]" />
              </div>
              <div className="absolute -inset-12 rounded-full border border-[#302A37]/35 animate-spin-slow-reverse pointer-events-none">
                <span className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2 h-2 rounded-full bg-[#FF8057] shadow-[0_0_10px_#FF8057]" />
              </div>
              <div className="absolute -inset-20 rounded-full border border-[#302A37]/20 pointer-events-none" />

              {/* Signature AdPluss 3D Sphere Logo */}
              <img
                src="/about-logo.png"
                alt="AdPluss Media"
                className="relative z-10 w-72 sm:w-84 md:w-96 max-w-full h-auto object-contain animate-float-y drop-shadow-[0_0_45px_rgba(133,0,255,0.6)] pointer-events-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4 Core Pillars */}
      <section className="py-20 px-4 sm:px-6 border-t border-[#302A37]/70">
        <div className="max-w-7xl mx-auto">
          <SectionReveal className="mb-12">
            <div className="eyebrow mb-4">Our Approach</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.05em] text-white">
              Built Around Real <span className="gradient-text">Outcomes.</span>
            </h2>
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-6">
            {PILLARS.map(({ icon: Icon, title, desc }, i) => (
              <SectionReveal key={title} delay={i * 0.06}>
                <SpotlightCard className="p-8 rounded-2xl bg-[#111116] border border-[#302A37] hover:border-[#8500FF]/60 h-full">
                  <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center text-white mb-5 shadow-[0_0_24px_rgba(133,0,255,0.35)]">
                    <Icon size={20} />
                  </div>
                  <h3 className="font-display text-2xl font-bold text-white mb-2.5">{title}</h3>
                  <p className="text-[#B9B2C2] text-sm leading-relaxed">{desc}</p>
                </SpotlightCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="py-20 px-4 sm:px-6 border-t border-[#302A37]/70">
        <div className="max-w-7xl mx-auto">
          <SectionReveal className="mb-12">
            <div className="eyebrow mb-4">How We Work</div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.05em] text-white">
              From Idea to <span className="gradient-text">Impact.</span>
            </h2>
          </SectionReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {WORKFLOW.map(({ num, title, desc }, i) => (
              <SectionReveal key={num} delay={i * 0.05}>
                <SpotlightCard className="p-6 rounded-2xl bg-[#111116] border border-[#302A37] h-full">
                  <div
                    className="font-display text-4xl font-bold mb-4"
                    style={{
                      WebkitTextStroke: '1px rgba(192,38,255,0.65)',
                      color: 'transparent',
                    }}
                  >
                    {num}
                  </div>
                  <h3 className="font-display text-lg font-bold text-white mb-2">{title}</h3>
                  <p className="text-xs text-[#B9B2C2] leading-relaxed">{desc}</p>
                </SpotlightCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
