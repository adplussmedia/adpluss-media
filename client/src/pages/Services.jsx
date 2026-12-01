import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SectionReveal from '../components/SectionReveal';
import SpotlightCard from '../components/SpotlightCard';
import usePageTitle from '../hooks/usePageTitle';
import { ServiceIcon } from '../utils/serviceIcon';
import { getServices } from '../services/api';
import { fallbackServices } from '../data/fallbackData';

export default function Services() {
  usePageTitle(
    'Services',
    'Google Ads, Meta Ads, SEO, Social Media Marketing, Creative & Reels, Web Development, and Branding & Strategy by AdPluss Media.'
  );
  const [services, setServices] = useState(fallbackServices);

  useEffect(() => {
    getServices()
      .then((r) => {
        if (r.data?.length) setServices(r.data);
      })
      .catch(() => {});
  }, []);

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
          <SectionReveal className="max-w-3xl mb-16">
            <div className="eyebrow mb-4">What We Do</div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.05em] leading-[1.02] text-white mb-5">
              Everything Your Brand Needs to <span className="gradient-text">Grow.</span>
            </h1>
            <p className="text-[#B9B2C2] text-base sm:text-lg leading-relaxed">
              Engage us for a single high-impact discipline or as your complete growth partner across paid acquisition, organic search, creative production, and web engineering.
            </p>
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
                        <ServiceIcon icon={s.icon} slug={s.slug} size={22} />
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="text-[#B9B2C2]/60 transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-[#C026FF]"
                      />
                    </div>
                    <h2 className="font-display text-2xl font-bold text-white mb-3">{s.title}</h2>
                    <p className="text-[#B9B2C2] text-sm leading-relaxed mb-6">
                      {s.shortDescription || s.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-5 border-t border-[#302A37]/70">
                    {(s.features || []).slice(0, 4).map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-xs text-[#B9B2C2]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#8500FF] shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
