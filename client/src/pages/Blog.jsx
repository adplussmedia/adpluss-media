import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, Search, User } from 'lucide-react';
import SectionReveal from '../components/SectionReveal';
import SpotlightCard from '../components/SpotlightCard';
import usePageTitle from '../hooks/usePageTitle';
import { getBlogs } from '../services/api';
import { fallbackBlogs } from '../data/fallbackData';

export default function Blog() {
  usePageTitle(
    'Insights',
    'Digital marketing insights, Google Ads playbooks, Meta creative frameworks, SEO guides, and growth strategies from AdPluss Media.'
  );
  const [articles, setArticles] = useState(fallbackBlogs);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    getBlogs()
      .then((r) => {
        if (r.data?.length) setArticles(r.data);
      })
      .catch(() => {});
  }, []);

  const categories = ['All', ...Array.from(new Set(articles.map((a) => a.category).filter(Boolean)))];
  const filtered = articles.filter((a) => {
    const matchesCat = category === 'All' || a.category === category;
    const q = search.toLowerCase();
    const matchesQuery =
      !q || a.title?.toLowerCase().includes(q) || a.excerpt?.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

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
            <div className="eyebrow mb-4">Insights</div>
            <h1 className="font-display text-5xl sm:text-6xl font-bold tracking-[-0.05em] text-white mb-5">
              Marketing <span className="gradient-text">Insights.</span>
            </h1>
            <p className="text-[#B9B2C2] text-base sm:text-lg leading-relaxed">
              Practical playbooks on paid acquisition, creative testing, compounding SEO, and conversion engineering.
            </p>
          </SectionReveal>

          <SectionReveal className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-12">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] border transition-all cursor-pointer ${
                    category === cat
                      ? 'bg-gradient-to-r from-[#8500FF] to-[#C026FF] border-[#C026FF] text-white shadow-[0_0_20px_rgba(133,0,255,0.45)]'
                      : 'bg-[#111116] border-[#302A37] text-[#B9B2C2] hover:border-[#8500FF] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full md:w-72">
              <Search
                size={15}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#B9B2C2]"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search insights..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#111116] border border-[#302A37] text-white text-sm placeholder:text-[#B9B2C2]/50 focus:outline-none focus:border-[#8500FF] transition-colors"
              />
            </div>
          </SectionReveal>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((a, i) => (
              <SectionReveal key={a.slug || a._id || a.title} delay={i * 0.05}>
                <SpotlightCard
                  as={Link}
                  to={`/blog/${a.slug}`}
                  className="group flex flex-col justify-between p-7 rounded-2xl bg-[#111116] border border-[#302A37] hover:border-[#8500FF]/70 h-full"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C026FF]">
                        {a.category}
                      </span>
                      <ArrowUpRight
                        size={16}
                        className="text-[#B9B2C2]/60 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C026FF]"
                      />
                    </div>
                    <h2 className="font-display text-xl font-bold text-white mb-3 leading-snug">
                      {a.title}
                    </h2>
                    <p className="text-[#B9B2C2] text-sm leading-relaxed mb-6">{a.excerpt}</p>
                  </div>

                  <div className="flex items-center justify-between pt-5 border-t border-[#302A37]/70 text-xs text-[#B9B2C2]">
                    <span className="flex items-center gap-1.5">
                      <User size={13} className="text-[#FF8057]" />
                      {a.author?.name || 'AdPluss Team'}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Clock size={13} className="text-[#C026FF]" />
                      {a.readTime || '5 min read'}
                    </span>
                  </div>
                </SpotlightCard>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
