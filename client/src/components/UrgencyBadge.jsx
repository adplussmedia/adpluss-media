import { Clock, Users, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

/**
 * Urgency badges to create FOMO and drive conversions
 * Shows limited availability or social proof
 */
export default function UrgencyBadge({ type = 'slots', count = 3, className = '' }) {
  const configs = {
    slots: {
      icon: Clock,
      text: `Only ${count} slots left this month`,
      color: '#FF8A45',
      bgColor: 'rgba(255, 138, 69, 0.1)',
      borderColor: 'rgba(255, 138, 69, 0.3)',
    },
    watching: {
      icon: Users,
      text: `${count} people viewing this page`,
      color: '#8000FF',
      bgColor: 'rgba(128, 0, 255, 0.1)',
      borderColor: 'rgba(128, 0, 255, 0.3)',
    },
    trending: {
      icon: TrendingUp,
      text: `${count} clients joined this week`,
      color: '#10B981',
      bgColor: 'rgba(16, 185, 129, 0.1)',
      borderColor: 'rgba(16, 185, 129, 0.3)',
    },
  };

  const config = configs[type] || configs.slots;
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${className}`}
      style={{
        backgroundColor: config.bgColor,
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: config.borderColor,
        color: config.color,
      }}
    >
      <motion.span
        className="w-2 h-2 rounded-full"
        style={{ backgroundColor: config.color }}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <Icon size={16} />
      <span>{config.text}</span>
    </motion.div>
  );
}
