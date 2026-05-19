import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface GradientButtonProps {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
}

export const GradientButton = ({
  children,
  onClick,
  disabled = false,
  loading = false,
  className = ''
}: GradientButtonProps) => {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02, y: disabled ? 0 : -2 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      onClick={onClick}
      disabled={disabled || loading}
      className={`relative px-8 py-4 rounded-xl font-medium text-white overflow-hidden transition-all ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
      style={{
        background: 'linear-gradient(135deg, #06b6d4, #10b981)',
        boxShadow: '0 0 30px rgba(6, 182, 212, 0.3)',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
      <span className="relative z-10">{loading ? 'Processing...' : children}</span>
    </motion.button>
  );
};
