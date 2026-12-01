import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

/**
 * Improved CTA button with specific value proposition
 * Better conversion than generic "Get Started" buttons
 */
export default function ImprovedCTA({ 
  variant = 'primary', // 'primary', 'secondary', 'ghost'
  size = 'md', // 'sm', 'md', 'lg'
  to,
  href,
  children,
  value, // e.g., "$500 Value", "Free Audit"
  className = '',
  ...props 
}) {
  const variants = {
    primary: 'bg-gradient-to-r from-[#8000FF] via-[#D000FF] to-[#FF8A45] text-white shadow-[0_0_30px_rgba(128,0,255,0.6)] hover:shadow-[0_0_45px_rgba(208,0,255,0.85)]',
    secondary: 'border-2 border-[#8000FF] text-[#8000FF] hover:bg-[#8000FF] hover:text-white hover:shadow-[0_0_25px_rgba(128,0,255,0.4)]',
    ghost: 'text-[#8000FF] hover:text-[#D000FF] hover:gap-3',
  };

  const sizes = {
    sm: 'px-5 py-2 text-sm',
    md: 'px-8 py-3.5 text-base',
    lg: 'px-10 py-4 text-lg',
  };

  const baseClasses = `inline-flex items-center justify-center gap-2 rounded-full font-bold transition-all duration-300 ${variants[variant]} ${sizes[size]} ${className}`;

  const content = (
    <>
      <span className="flex flex-col items-start">
        <span>{children}</span>
        {value && (
          <span className="text-xs font-normal opacity-90">
            {value}
          </span>
        )}
      </span>
      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
    </>
  );

  const Component = to ? Link : href ? 'a' : 'button';
  const linkProps = to ? { to } : href ? { href, target: '_blank', rel: 'noopener noreferrer' } : {};

  return (
    <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
      <Component className={`${baseClasses} group`} {...linkProps} {...props}>
        {content}
      </Component>
    </motion.div>
  );
}
