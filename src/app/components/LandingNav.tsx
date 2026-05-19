import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';

interface LandingNavProps {
  onNavigate: (page: string) => void;
}

export const LandingNav = ({ onNavigate }: LandingNavProps) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#060408]/80 backdrop-blur-xl border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#a855f7] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold bg-gradient-to-r from-[#00D9FF] via-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
              NexScore AI
            </h1>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <button
            onClick={() => onNavigate('dashboard')}
            className="text-sm text-white/70 hover:text-white transition-colors"
          >
            Dashboard
          </button>
          <button
            onClick={() => onNavigate('risk-analysis')}
            className="text-sm text-white/70 hover:text-white transition-colors"
          >
            Analyze Risk
          </button>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => onNavigate('login')}
            className="text-sm text-white/70 hover:text-white transition-colors"
          >
            Sign In
          </button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate('login')}
            className="px-6 py-2 rounded-lg bg-gradient-to-r from-[#00D9FF] to-[#a855f7] text-white text-sm font-medium"
          >
            Get Started
          </motion.button>
        </div>
      </div>
    </nav>
  );
};
