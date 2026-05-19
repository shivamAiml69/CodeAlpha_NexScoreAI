import { motion } from 'motion/react';
import { ReactNode } from 'react';
import { fadeInUp } from '../animations/variants';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  index?: number;
}

export const GlassCard = ({ children, className = '', index = 0 }: GlassCardProps) => {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      transition={{ delay: index * 0.1 }}
      className={`bg-[rgba(17,13,26,0.75)] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 ${className}`}
    >
      {children}
    </motion.div>
  );
};
