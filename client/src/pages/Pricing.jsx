import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react';
import SectionReveal from '../components/SectionReveal';
import SpotlightCard from '../components/SpotlightCard';
import usePageTitle from '../hooks/usePageTitle';
import { getPackages } from '../services/api';
import { fallbackPackages, referenceFaqs } from '../data/fallbackData';

export default function Pricing() {
  usePageTitle(
    'Pricing',
    'Plans that scale with you — Starter Growth, Business Growth, and Performance Partner retainers from AdPluss Media.'
  );
  const [packages, setPackages] = useState(fallbackPackages);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    getPackages()
      .then((r) => {
        if (r.data?.length) setPackages(r.data);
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
          <SectionReveal className="text-center max-w-2xl mx-auto mb-16">
            <div className="eyebrow mb-4">Pricing</div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.05em] text-white mb-5">
              Plans That Scale <span className="gradient-text">With You.</span>
            </h1>
            <p className="text-[#B9B2C2] text-base sm:text-lg">
              Ad spend is never included — you pay platforms directly and keep full control.
            </p>
          </SectionReveal>

          <div className="grid lg:grid-cols-3 gap-7 items-stretch mb-24">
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
                    className={`relative p-8 rounded-3xl border h-full flex flex-col justify-between ${
                      pkg.isPopular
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
                      <h2 className="font-display text-2xl font-bold text-white mb-2">{pkg.name}</h2>
                      <p className="text-[#B9B2C2] text-sm mb-6">{pkg.description}</p>
                      <div className="flex items-baseline gap-1.5 mb-7 pb-7 border-b border-[#302A37]">
                        <span className="font-display text-4xl font-bold text-white">{priceLabel}</span>
                        {billingLabel && (
                          <span className="text-[#B9B2C2] text-sm">{billingLabel}</span>
                        )}
                      </div>
                      <ul className="space-y-3.5 mb-8">
                        {(pkg.features || []).map((f) => (
                          <li key={f} className="flex items-start gap-3 text-sm text-[#B9B2C2]">
                            <ArrowRight size={15} className="text-[#C026FF] mt-0.5 shrink-0" />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      to="/contact"
                      className={`group flex items-center justify-center gap-2 w-full py-3.5 rounded-full text-sm font-semibold transition-all ${
                        pkg.isPopular
                          ? 'btn-gradient-pill text-white'
                          : 'border border-[#302A37] bg-[#050505] text-white hover:border-[#C026FF]'
                      }`}
                    >
                      <span>{ctaText}</span>
                      <ArrowUpRight
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </SpotlightCard>
                </SectionReveal>
              );
            })}
          </div>

          {/* Pricing FAQ */}
          <div className="max-w-3xl mx-auto">
            <SectionReveal className="text-center mb-10">
              <div className="eyebrow mb-3">FAQ</div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">
                Questions, <span className="gradient-text">Answered.</span>
              </h2>
            </SectionReveal>
            <div className="space-y-3.5">
              {referenceFaqs.map(({ q, a }, i) => {
                const isOpen = openFaq === i;
                return (
                  <div
                    key={q}
                    className={`rounded-2xl border transition-colors ${
                      isOpen ? 'bg-[#19151F]/70 border-[#8500FF]/60' : 'bg-[#111116] border-[#302A37]'
                    }`}
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? -1 : i)}
                      className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-display text-base font-semibold text-white">{q}</span>
                      <ChevronDown
                        size={18}
                        className={`shrink-0 transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#FF8057]' : 'text-[#B9B2C2]'
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 text-[#B9B2C2] text-sm leading-relaxed">
                        {a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
