import { motion } from 'framer-motion';

/**
 * Client logo section to build trust and credibility
 * Displays logos in a grid with hover effects
 */
export default function ClientLogos({ logos = [], heading = 'Trusted by Leading Brands' }) {
  // Fallback demo logos if none provided
  const defaultLogos = [
    { name: 'TechCorp', url: null },
    { name: 'Fashion Hub', url: null },
    { name: 'FoodDelight', url: null },
    { name: 'HealthPlus', url: null },
    { name: 'EduWorld', url: null },
    { name: 'FinanceGo', url: null },
  ];

  const displayLogos = logos.length > 0 ? logos : defaultLogos;

  return (
    <section className="py-16 border-y border-[#292929] bg-[#101014]/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <p className="text-center text-[#A1A1AA] text-sm font-semibold tracking-wider uppercase mb-8">
          {heading}
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {displayLogos.map((logo, i) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.1, opacity: 1 }}
              className="flex items-center justify-center p-6 rounded-xl bg-[#101014] border border-[#292929] hover:border-[#8000FF]/30 transition-all opacity-60 hover:opacity-100 group"
            >
              {logo.url ? (
                <img 
                  src={logo.url} 
                  alt={`${logo.name} logo`}
                  className="max-w-full h-8 object-contain grayscale group-hover:grayscale-0 transition-all"
                />
              ) : (
                <div className="text-center">
                  <div className="text-white font-bold text-sm group-hover:text-[#8000FF] transition-colors">
                    {logo.name}
                  </div>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <p className="text-center text-[#A1A1AA] text-xs mt-8">
          Join 150+ successful brands growing with AdPluss Media
        </p>
      </div>
    </section>
  );
}
