import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

export default function Logo({
  src,
  size = 'md',
  className = '',
  linkTo = '/',
  animated = true,
  showText = false,
}) {
  const dimensions = {
    xs: { img: 'h-8 w-auto', text: 'text-base', sub: 'text-[9px]' },
    sm: { img: 'h-11 w-auto', text: 'text-lg', sub: 'text-[10px]' },
    md: { img: 'h-12 w-auto', text: 'text-xl', sub: 'text-xs' },
    lg: { img: 'h-16 w-auto', text: 'text-2xl', sub: 'text-sm' },
    xl: { img: 'h-24 w-auto', text: 'text-3xl', sub: 'text-base' },
  }[size] || { img: 'h-12 w-auto', text: 'text-xl', sub: 'text-xs' };

  const imageSource = src || '/logo-nobg.png';

  const content = (
    <div className={`flex items-center gap-2.5 group cursor-pointer ${className}`}>
      <div className="relative shrink-0 flex items-center justify-center">
        <motion.img
          src={imageSource}
          alt="AdPluss Media Logo"
          className={`relative ${dimensions.img} object-contain group-hover:drop-shadow-[0_0_14px_rgba(192,38,255,0.65)] transition-all duration-300`}
          whileHover={animated ? { scale: 1.04 } : undefined}
          whileTap={animated ? { scale: 0.96 } : undefined}
        />
      </div>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`font-display font-bold tracking-tight ${dimensions.text}`}>
            <span className="bg-gradient-to-r from-white via-white to-[#C026FF] bg-clip-text text-transparent">
              AdPluss
            </span>
          </span>
          <span
            className={`font-semibold tracking-[0.28em] text-[#B9B2C2] uppercase mt-0.5 group-hover:text-[#FF8057] transition-colors ${dimensions.sub}`}
          >
            MEDIA
          </span>
        </div>
      )}
    </div>
  );

  if (linkTo) {
    return <Link to={linkTo}>{content}</Link>;
  }

  return content;
}
