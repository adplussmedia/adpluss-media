import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Enhanced testimonial card with photo and rating
 * More credible than plain text testimonials
 */
export default function TestimonialCard({ 
  clientName, 
  company, 
  role = '',
  feedback, 
  rating = 5,
  photo = null,
  className = '' 
}) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className={`p-7 rounded-2xl bg-[#101014] border border-[#292929] hover:border-[#8000FF]/40 transition-all h-full flex flex-col ${className}`}
    >
      {/* Quote Icon */}
      <div className="mb-4">
        <Quote size={32} className="text-[#8000FF]/30" />
      </div>

      {/* Rating */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={16}
            className={i < rating ? 'text-[#FF8A45] fill-[#FF8A45]' : 'text-[#292929]'}
          />
        ))}
      </div>

      {/* Feedback */}
      <p className="text-[#A1A1AA] text-sm leading-relaxed mb-6 flex-1 italic">
        "{feedback}"
      </p>

      {/* Client Info */}
      <div className="pt-4 border-t border-[#292929]/70 flex items-center gap-3">
        {photo ? (
          <img
            src={photo}
            alt={clientName}
            className="w-12 h-12 rounded-full object-cover border-2 border-[#8000FF]/30"
          />
        ) : (
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8000FF] to-[#D000FF] flex items-center justify-center text-white font-bold text-lg">
            {clientName.charAt(0)}
          </div>
        )}
        
        <div>
          <div className="text-white font-bold text-sm">{clientName}</div>
          <div className="text-[#8000FF] text-xs font-medium">{role || company}</div>
          {role && company && (
            <div className="text-[#A1A1AA] text-xs">{company}</div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
