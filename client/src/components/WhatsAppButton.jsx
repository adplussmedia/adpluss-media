import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsAppButton({
  phone = '919081430119',
  message = "Hi AdPluss Media! I'd like to discuss a digital marketing project.",
}) {
  const whatsappUrl = `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(message)}`;

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-[0_0_30px_rgba(133,0,255,0.55)] hover:shadow-[0_0_45px_rgba(192,38,255,0.85)] border border-[#C026FF]/60 transition-shadow relative group"
        style={{
          background: 'linear-gradient(135deg, #8500FF 0%, #C026FF 70%, #FF8057 100%)',
        }}
      >
        <MessageCircle size={24} className="relative z-10" />
      </motion.a>
    </div>
  );
}
