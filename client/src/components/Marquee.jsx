const CAPABILITIES = [
  'Google Ads',
  'Meta Ads',
  'SEO',
  'Creative & Reels',
  'Web Development',
  'Social Media',
  'Branding',
];

export default function Marquee({ items = CAPABILITIES }) {
  const track = [...items, ...items];

  return (
    <div className="marquee-wrap border-y border-[#302A37] bg-[#050505] py-7 overflow-hidden select-none">
      <div className="animate-marquee items-center">
        {track.map((item, idx) => (
          <div key={`${item}-${idx}`} className="flex items-center shrink-0">
            <span className="marquee-outline text-3xl sm:text-5xl font-bold tracking-tight px-6 sm:px-9 cursor-default">
              {item}
            </span>
            <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-[#8500FF] to-[#C026FF] shadow-[0_0_12px_rgba(192,38,255,0.8)] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}
