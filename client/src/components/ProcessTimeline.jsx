import { CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Visual process timeline showing how you work
 * Builds trust by showing clear methodology
 */
export default function ProcessTimeline({ steps = [] }) {
  const defaultSteps = [
    {
      title: 'Discovery & Strategy',
      description: 'We analyze your business, competitors, and target audience to create a tailored digital marketing strategy.',
      duration: 'Week 1-2',
    },
    {
      title: 'Campaign Setup',
      description: 'Build campaigns, create content, optimize technical elements, and set up tracking systems.',
      duration: 'Week 3-4',
    },
    {
      title: 'Launch & Optimization',
      description: 'Launch campaigns and continuously optimize based on real-time data and performance metrics.',
      duration: 'Week 5-8',
    },
    {
      title: 'Scale & Report',
      description: 'Scale winning strategies, provide detailed reports, and refine approach for maximum ROI.',
      duration: 'Week 9+',
    },
  ];

  const displaySteps = steps.length > 0 ? steps : defaultSteps;

  return (
    <div className="relative">
      {/* Vertical line connecting steps */}
      <div className="absolute left-[23px] top-8 bottom-8 w-0.5 bg-gradient-to-b from-[#8000FF] via-[#D000FF] to-[#FF8A45] hidden md:block" />

      <div className="space-y-8">
        {displaySteps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative flex gap-6"
          >
            {/* Step number indicator */}
            <div className="flex-shrink-0 relative">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#8000FF] to-[#D000FF] flex items-center justify-center text-white font-black text-lg shadow-[0_0_20px_rgba(128,0,255,0.4)] z-10 relative">
                {index + 1}
              </div>
            </div>

            {/* Step content */}
            <div className="flex-1 pb-8">
              <div className="flex items-start justify-between mb-2">
                <h3 className="text-white font-bold text-xl">
                  {step.title}
                </h3>
                <span className="text-[#8000FF] text-sm font-semibold px-3 py-1 rounded-full bg-[#8000FF]/10 border border-[#8000FF]/30">
                  {step.duration}
                </span>
              </div>
              
              <p className="text-[#A1A1AA] text-sm leading-relaxed mb-4">
                {step.description}
              </p>

              {step.deliverables && (
                <div className="space-y-2">
                  <p className="text-xs text-[#A1A1AA] font-semibold uppercase tracking-wider">
                    Deliverables:
                  </p>
                  <ul className="space-y-1.5">
                    {step.deliverables.map((item, i) => (
                      <li key={i} className="flex items-center gap-2 text-sm text-[#A1A1AA]">
                        <CheckCircle size={14} className="text-[#10B981] flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
