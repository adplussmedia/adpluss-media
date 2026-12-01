import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Play } from 'lucide-react';
import SectionReveal from '../components/SectionReveal';
import LazyImage from '../components/LazyImage';
import usePageTitle from '../hooks/usePageTitle';
import { getPortfolio } from '../services/api';
import { fallbackPortfolio, creativeShowcaseItems } from '../data/fallbackData';

export default function Portfolio() {
  usePageTitle(
    'Selected Work',
    'Explore AdPluss Media selected case studies and creative showcase across real estate, D2C fashion, education, and fitness.'
  );
  const [projects, setProjects] = useState(fallbackPortfolio);
  const [active, setActive] = useState('All');

  useEffect(() => {
    getPortfolio()
      .then((r) => {
        if (r.data?.length) setProjects(r.data);
      })
      .catch(() => {});
  }, []);

  const categories = ['All', ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean)))];
  const filtered = active === 'All' ? projects : projects.filter((p) => p.category === active);

  return (
    <div className="pt-[77px] bg-[#050505] text-white min-h-screen">
      <section className="py-24 px-4 sm:px-6 relative overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at center, rgba(133,0,255,0.18), rgba(255,128,87,0.08) 55%, transparent 75%)',
            filter: 'blur(90px)',
          }}
        />

        <div className="relative max-w-7xl mx-auto">
          <SectionReveal className="max-w-3xl mb-12">
            <div className="eyebrow mb-4">Selected Work</div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.05em] text-white mb-5">
              Our Selected <span className="gradient-text">Work.</span>
            </h1>
            <p className="text-[#B9B2C2] text-base sm:text-lg leading-relaxed">
              Performance campaigns, brand launches, and conversion-focused web experiences built for ambitious businesses.
            </p>
          </SectionReveal>

          <SectionReveal className="flex flex-wrap gap-2.5 mb-12">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-[0.15em] border transition-all cursor-pointer ${
                  active === cat
                    ? 'bg-gradient-to-r from-[#8500FF] to-[#C026FF] border-[#C026FF] text-white shadow-[0_0_20px_rgba(133,0,255,0.45)]'
                    : 'bg-[#111116] border-[#302A37] text-[#B9B2C2] hover:border-[#8500FF] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </SectionReveal>

          <div className="grid md:grid-cols-2 gap-7 mb-24">
            {filtered.map((p, i) => (
              <SectionReveal key={p.slug || p._id || p.title} delay={i * 0.06}>
                <Link
                  to={`/portfolio/${p.slug}`}
                  className="group block rounded-2xl overflow-hidden bg-[#111116] border border-[#302A37] hover:border-[#8500FF]/70 transition-all duration-300 h-full"
                >
                  <div className="img-card-wrap relative h-72 sm:h-80 overflow-hidden bg-[#19151F]">
                    {p.thumbnail ? (
                      <LazyImage
                        src={p.thumbnail}
                        alt={p.title}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        style={{ willChange: 'transform', transform: 'translateZ(0)' }}
                      />
                    ) : (
                      <div className="w-full h-full gradient-bg opacity-25" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/25 to-transparent" />
                    <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#050505]/90 border border-[#302A37] text-[10px] font-semibold tracking-[0.2em] uppercase text-[#B9B2C2]">
                      {p.badge || 'CONCEPT'}
                    </span>
                    <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#050505]/90 border border-[#302A37] flex items-center justify-center text-white group-hover:border-[#C026FF] transition-colors">
                      <ArrowUpRight
                        size={16}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C026FF]"
                      />
                    </div>
                  </div>
                  <div className="p-7">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C026FF] mb-1.5">
                      {p.category}
                    </div>
                    <h2 className="font-display text-2xl font-bold text-white mb-1">{p.title}</h2>
                    <p className="text-sm text-[#FF8057] font-medium mb-3">{p.results}</p>
                    <p className="text-sm text-[#B9B2C2] leading-relaxed">{p.description}</p>
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>

          {/* Creative Showcase */}
          <SectionReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pt-16 border-t border-[#302A37]">
            <div>
              <div className="eyebrow mb-4">Creative Showcase</div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.05em] text-white">
                Made to be <span className="gradient-text">Remembered.</span>
              </h2>
            </div>
            <p className="text-[#B9B2C2] text-sm sm:text-base max-w-md">
              Reels, ad creatives, motion graphics and brand visuals from the studio floor.
            </p>
          </SectionReveal>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {creativeShowcaseItems.map((item, i) => (
              <SectionReveal key={item.title} delay={i * 0.05}>
                <Link
                  to="/services/creative"
                  className="img-card-wrap group relative block h-64 rounded-2xl overflow-hidden border border-[#302A37] bg-[#111116] hover:border-[#C026FF]/70 transition-all"
                >
                  <LazyImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    style={{ willChange: 'transform', transform: 'translateZ(0)' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/30 to-transparent" />
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-11 h-11 rounded-full bg-[#050505]/90 border border-white/25 flex items-center justify-center text-white group-hover:scale-105 transition-transform duration-300">
                      <Play size={16} fill="currentColor" className="ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                    <div>
                      <div className="text-[11px] uppercase tracking-[0.2em] text-[#FF8057] font-semibold mb-1">
                        {item.category}
                      </div>
                      <div className="font-display text-lg font-bold text-white">{item.title}</div>
                    </div>
                    <ArrowUpRight size={16} className="text-[#C026FF]" />
                  </div>
                </Link>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
