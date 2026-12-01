import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle } from 'lucide-react';
import SectionReveal from '../components/SectionReveal';
import SpotlightCard from '../components/SpotlightCard';
import usePageTitle from '../hooks/usePageTitle';
import { ServiceIcon } from '../utils/serviceIcon';
import { getServiceBySlug } from '../services/api';
import { fallbackServices } from '../data/fallbackData';

export default function ServiceDetails() {
  const { slug } = useParams();
  const [service, setService] = useState(
    () => fallbackServices.find((s) => s.slug === slug) || null
  );

  useEffect(() => {
    getServiceBySlug(slug)
      .then((r) => {
        if (r.data) setService(r.data);
      })
      .catch(() => {
        const fb = fallbackServices.find((s) => s.slug === slug);
        if (fb) setService(fb);
      });
  }, [slug]);

  const title = service?.title || slug?.replace(/-/g, ' ');
  usePageTitle(title, service?.shortDescription || service?.description);

  return (
    <div className="pt-[77px] bg-[#050505] text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-24">
        <SectionReveal>
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-[#B9B2C2] hover:text-white mb-10 text-sm transition-colors"
          >
            <ArrowLeft size={16} /> Back to Services
          </Link>

          <div className="w-14 h-14 rounded-2xl bg-[#19151F] border border-[#302A37] flex items-center justify-center mb-6">
            <ServiceIcon icon={service?.icon} slug={slug} size={26} />
          </div>

          <div className="eyebrow mb-3">Service Detail</div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-[-0.04em] text-white mb-5 capitalize">
            {title}
          </h1>
          <p className="text-[#B9B2C2] text-base sm:text-lg leading-relaxed mb-12">
            {service?.description ||
              `Our ${title} capability is engineered to capture demand, elevate brand perception, and drive measurable growth.`}
          </p>

          {(service?.features?.length > 0 || service?.benefits?.length > 0) && (
            <div className="grid md:grid-cols-2 gap-6 mb-12">
              {service?.features?.length > 0 && (
                <SpotlightCard className="p-7 rounded-2xl bg-[#111116] border border-[#302A37]">
                  <h2 className="font-display text-white font-bold text-xl mb-5">
                    What&apos;s Included
                  </h2>
                  <ul className="space-y-3.5">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-[#B9B2C2]">
                        <CheckCircle size={16} className="text-[#C026FF] mt-0.5 shrink-0" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              )}

              {service?.benefits?.length > 0 && (
                <SpotlightCard className="p-7 rounded-2xl bg-[#111116] border border-[#302A37]">
                  <h2 className="font-display text-white font-bold text-xl mb-5">Key Outcomes</h2>
                  <ul className="space-y-3.5">
                    {service.benefits.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-sm text-[#B9B2C2]">
                        <CheckCircle size={16} className="text-[#FF8057] mt-0.5 shrink-0" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </SpotlightCard>
              )}
            </div>
          )}

          <div className="p-8 sm:p-10 rounded-3xl bg-[#19151F] border border-[#8500FF]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold text-white mb-1.5">
                Ready to scale with {title}?
              </h3>
              <p className="text-[#B9B2C2] text-sm">
                Get a clear strategy roadmap tailored to your brand and budget.
              </p>
            </div>
            <Link
              to="/contact"
              className="group btn-gradient-pill inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-white text-sm font-semibold shrink-0"
            >
              <span>Start a Project</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </SectionReveal>
      </div>
    </div>
  );
}
