import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface PlaceholderSectionProps {
  title: string;
  description: string;
  icon: LucideIcon;
  delay?: number;
}

export default function PlaceholderSection({
  title,
  description,
  icon: Icon,
  delay = 0,
}: PlaceholderSectionProps) {
  return (
    <motion.div
      className="
        bg-white/10 backdrop-blur-sm rounded-2xl p-8
        border border-white/20 hover:border-white/40
        transition-colors duration-300
      "
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ scale: 1.02, y: -5 }}
    >
      <motion.div
        className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4"
        whileHover={{ rotate: 360 }}
        transition={{ duration: 0.6 }}
      >
        <Icon className="w-8 h-8 text-white" />
      </motion.div>
      <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </motion.div>
  );
}
