import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle } from 'lucide-react';
import SectionReveal from '../components/SectionReveal';
import SpotlightCard from '../components/SpotlightCard';
import LazyImage from '../components/LazyImage';
import usePageTitle from '../hooks/usePageTitle';
import { getPortfolioBySlug } from '../services/api';
import { fallbackPortfolio } from '../data/fallbackData';

export default function CaseStudy() {
  const { slug } = useParams();
  const [project, setProject] = useState(
    () => fallbackPortfolio.find((p) => p.slug === slug) || null
  );

  useEffect(() => {
    getPortfolioBySlug(slug)
      .then((r) => {
        if (r.data) setProject(r.data);
      })
      .catch(() => {
        const fb = fallbackPortfolio.find((p) => p.slug === slug);
        if (fb) setProject(fb);
      });
  }, [slug]);

  const title = project?.title || slug?.replace(/-/g, ' ');
  usePageTitle(title, project?.description);

  return (
    <div className="pt-[77px] bg-[#050505] text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-24">
        <SectionReveal>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-[#B9B2C2] hover:text-white mb-10 text-sm transition-colors"
          >
            <ArrowLeft size={16} /> Back to Selected Work
          </Link>

          {project?.category && (
            <div className="eyebrow mb-4">{project.category}</div>
          )}
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.04em] text-white mb-5 capitalize">
            {title}
          </h1>

          <div className="flex flex-wrap gap-6 text-sm text-[#B9B2C2] mb-10 pb-8 border-b border-[#302A37]">
            {project?.client && (
              <div>
                Client: <span className="text-white font-semibold">{project.client}</span>
              </div>
            )}
            {project?.results && (
              <div>
                Focus: <span className="text-[#FF8057] font-semibold">{project.results}</span>
              </div>
            )}
          </div>

          {project?.thumbnail && (
            <div className="rounded-3xl overflow-hidden border border-[#302A37] mb-10 bg-[#111116]">
              <LazyImage
                src={project.thumbnail}
                alt={title}
                className="w-full max-h-[420px] object-cover"
              />
            </div>
          )}

          <p className="text-[#B9B2C2] text-base sm:text-lg leading-relaxed mb-10">
            {project?.description ||
              'This engagement demonstrates our integrated approach across strategy, creative production, and performance optimization.'}
          </p>

          {(project?.challenge || project?.solution) && (
            <div className="grid md:grid-cols-2 gap-6 mb-10">
              {project.challenge && (
                <SpotlightCard className="p-7 rounded-2xl bg-[#111116] border border-[#302A37]">
                  <h2 className="font-display text-white font-bold text-xl mb-3">The Challenge</h2>
                  <p className="text-[#B9B2C2] text-sm leading-relaxed">{project.challenge}</p>
                </SpotlightCard>
              )}
              {project.solution && (
                <SpotlightCard className="p-7 rounded-2xl bg-[#111116] border border-[#302A37]">
                  <h2 className="font-display text-white font-bold text-xl mb-3">Our Strategy</h2>
                  <p className="text-[#B9B2C2] text-sm leading-relaxed">{project.solution}</p>
                </SpotlightCard>
              )}
            </div>
          )}

          {project?.technologies?.length > 0 && (
            <div className="mb-12">
              <h3 className="font-display text-white font-semibold mb-4">
                Channels &amp; Capabilities
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {project.technologies.map((t) => (
                  <span
                    key={t}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111116] border border-[#302A37] text-xs text-[#B9B2C2]"
                  >
                    <CheckCircle size={13} className="text-[#C026FF]" /> {t}
                  </span>
                ))}
              </div>
            </div>
          )}

          <Link
            to="/contact"
            className="group btn-gradient-pill inline-flex items-center gap-2.5 px-8 py-4 rounded-full text-white text-sm font-semibold"
          >
            <span>Start a Similar Project</span>
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </SectionReveal>
      </div>
    </div>
  );
}
