import {
  Target,
  Megaphone,
  Search,
  TrendingUp,
  Clapperboard,
  CodeXml,
  Palette,
  Sparkles,
} from 'lucide-react';

const ICON_MAP = {
  Target,
  Megaphone,
  Search,
  TrendingUp,
  Clapperboard,
  CodeXml,
  Palette,
  'google-ads': Target,
  'meta-ads': Megaphone,
  seo: Search,
  'social-media': TrendingUp,
  creative: Clapperboard,
  'web-development': CodeXml,
  branding: Palette,
};

export function ServiceIcon({ icon, slug, size = 20, className = 'text-[#C026FF]' }) {
  const IconComp = ICON_MAP[icon] || ICON_MAP[slug] || Sparkles;
  return <IconComp size={size} className={className} />;
}
