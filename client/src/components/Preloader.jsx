import { motion } from 'framer-motion';

export default function Preloader() {
  return (
    <motion.div
      className="fixed inset-0 bg-[#050505] flex items-center justify-center z-50 overflow-hidden"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      {/* Background ambient radial gradients */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(128,0,255,0.25) 0%, rgba(208,0,255,0.08) 40%, transparent 70%)', filter: 'blur(60px)' }}
        />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/3 -translate-y-2/3 w-[300px] h-[300px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(255,138,69,0.2) 0%, transparent 60%)', filter: 'blur(40px)' }}
        />
      </div>

      <div className="relative text-center flex flex-col items-center">
        {/* Animated Brand Logo Reveal */}
        <motion.div
          className="relative mb-6"
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Pulsing glow aura */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, #8000FF 0%, #D000FF 50%, transparent 75%)',
              filter: 'blur(25px)',
            }}
            animate={{
              scale: [1, 1.35, 1],
              opacity: [0.5, 0.9, 0.5],
            }}
            transition={{
              duration: 2.2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          <motion.img
            src="/logo-nobg.png"
            alt="AdPluss Media"
            className="relative w-44 sm:w-52 h-auto object-contain drop-shadow-[0_0_35px_rgba(133,0,255,0.65)]"
            animate={{
              y: [-4, 4, -4],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>

        {/* Brand Subtitle Entrance */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.55 }}
        >
          <p className="text-[#B9B2C2] text-xs uppercase tracking-[0.3em]">
            Digital Marketing Agency
          </p>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          className="mt-8 w-44 h-1 bg-[#101014] rounded-full overflow-hidden border border-[#292929]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <motion.div
            className="h-full bg-gradient-to-r from-[#8000FF] via-[#D000FF] to-[#FF8A45] rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
