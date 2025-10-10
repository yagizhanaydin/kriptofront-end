import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

interface PrimaryButtonProps {
  onClick?: () => void;
}

export default function PrimaryButton({ onClick }: PrimaryButtonProps) {
  return (
    <motion.button
      onClick={onClick}
      className="
        relative px-8 py-4 rounded-xl font-bold text-lg
        bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600
        text-white shadow-2xl overflow-hidden
        group
      "
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600"
        initial={{ x: '-100%' }}
        whileHover={{ x: '100%' }}
        transition={{ duration: 0.8 }}
      />

      <motion.div
        className="absolute inset-0"
        animate={{
          background: [
            'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            'radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)',
          ],
        }}
        transition={{ duration: 3, repeat: Infinity }}
      />

      <span className="relative z-10 flex items-center gap-2">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        >
          <Sparkles className="w-5 h-5" />
        </motion.div>
        Click Me
      </span>

      <motion.div
        className="absolute inset-0 rounded-xl"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <div className="absolute inset-0 bg-white opacity-20 rounded-xl" />
      </motion.div>
    </motion.button>
  );
}
