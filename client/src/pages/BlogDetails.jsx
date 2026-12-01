import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, Clock, User, Share2, Check } from 'lucide-react';
import SectionReveal from '../components/SectionReveal';
import SpotlightCard from '../components/SpotlightCard';
import LazyImage from '../components/LazyImage';
import usePageTitle from '../hooks/usePageTitle';
import { getBlogBySlug, getBlogs } from '../services/api';
import { fallbackBlogs } from '../data/fallbackData';

export default function BlogDetails() {
  const { slug } = useParams();
  const [post, setPost] = useState(() => fallbackBlogs.find((b) => b.slug === slug) || null);
  const [related, setRelated] = useState([]);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    getBlogBySlug(slug)
      .then((r) => {
        if (r.data) setPost(r.data);
      })
      .catch(() => {
        const fb = fallbackBlogs.find((b) => b.slug === slug);
        if (fb) setPost(fb);
      });
    getBlogs()
      .then((r) => {
        const list = r.data?.length ? r.data : fallbackBlogs;
        setRelated(list.filter((b) => b.slug !== slug).slice(0, 2));
      })
      .catch(() => setRelated(fallbackBlogs.filter((b) => b.slug !== slug).slice(0, 2)));
  }, [slug]);

  const title = post?.title || slug?.replace(/-/g, ' ');
  usePageTitle(post?.metaTitle || title, post?.metaDescription || post?.excerpt);

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="pt-[77px] bg-[#050505] text-white min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-24">
        <SectionReveal>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-[#B9B2C2] hover:text-white mb-10 text-sm transition-colors"
          >
            <ArrowLeft size={16} /> Back to Insights
          </Link>

          {post?.category && <div className="eyebrow mb-4">{post.category}</div>}
          <h1 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.04em] text-white mb-6 leading-tight">
            {title}
          </h1>

          <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#B9B2C2] pb-6 mb-8 border-b border-[#302A37]">
            <div className="flex items-center gap-5">
              <span className="flex items-center gap-1.5">
                <User size={14} className="text-[#FF8057]" />
                {post?.author?.name || 'AdPluss Team'}
              </span>
              <span className="flex items-center gap-1.5">
                <Clock size={14} className="text-[#C026FF]" />
                {post?.readTime || '5 min read'}
              </span>
            </div>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-[#302A37] bg-[#111116] hover:border-[#C026FF] text-white transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check size={13} className="text-green-400" /> Link Copied
                </>
              ) : (
                <>
                  <Share2 size={13} /> Share
                </>
              )}
            </button>
          </div>

          {post?.featuredImage && (
            <LazyImage
              src={post.featuredImage}
              alt={title}
              className="w-full max-h-96 object-cover rounded-3xl mb-8 border border-[#302A37]"
            />
          )}

          <div className="space-y-5 text-[#B9B2C2] leading-relaxed whitespace-pre-line text-base">
            {post?.content || post?.excerpt || 'Full article content.'}
          </div>

          {post?.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-10 pt-6 border-t border-[#302A37]">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3.5 py-1.5 rounded-full bg-[#111116] border border-[#302A37] text-xs text-[#B9B2C2]"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          {related.length > 0 && (
            <div className="mt-16 pt-10 border-t border-[#302A37]">
              <h2 className="font-display text-white font-bold text-2xl mb-6">
                Related <span className="gradient-text">Insights</span>
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {related.map((r) => (
                  <SpotlightCard
                    key={r.slug}
                    as={Link}
                    to={`/blog/${r.slug}`}
                    className="group p-6 rounded-2xl bg-[#111116] border border-[#302A37] hover:border-[#8500FF]/70 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C026FF]">
                        {r.category}
                      </span>
                      <h3 className="font-display text-white font-bold text-base mt-2 line-clamp-2">
                        {r.title}
                      </h3>
                    </div>
                    <span className="inline-flex items-center gap-1 text-xs text-[#B9B2C2] mt-4 group-hover:text-white">
                      Read article <ArrowUpRight size={13} className="text-[#C026FF]" />
                    </span>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          )}
        </SectionReveal>
      </div>
    </div>
  );
}
