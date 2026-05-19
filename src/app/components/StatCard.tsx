import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';
import { fadeInUp, cardHover } from '../animations/variants';

interface StatCardProps {
  title: string;
  value: string;
  change?: string;
  icon: LucideIcon;
  color: string;
  index: number;
}

export const StatCard = ({ title, value, change, icon: Icon, color, index }: StatCardProps) => {
  return (
    <motion.div
      variants={fadeInUp}
      initial="hidden"
      animate="visible"
      transition={{ delay: index * 0.1 }}
      whileHover="hover"
      className="relative group"
    >
      <motion.div
        variants={cardHover}
        className="bg-[rgba(17,13,26,0.75)] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 relative overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${color}15, transparent 70%)`,
          }}
        />

        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${color}20, ${color}10)`,
                boxShadow: `0 0 20px ${color}30`,
              }}
            >
              <Icon className="w-6 h-6" style={{ color }} />
            </div>
            {change && (
              <span className="text-xs px-2 py-1 rounded-full bg-[#22c55e]/20 text-[#22c55e]">
                {change}
              </span>
            )}
          </div>

          <p className="text-[#94a3b8] text-sm mb-1">{title}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
        </div>
      </motion.div>
    </motion.div>
  );
};
