import { useState } from 'react';
import { motion } from 'motion/react';
import { Fingerprint, Sparkles, Lock, Mail } from 'lucide-react';

interface LoginProps {
  onNavigate: (page: string) => void;
}

export const Login = ({ onNavigate }: LoginProps) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNavigate('dashboard');
  };

  return (
    <div className="min-h-screen bg-[#060408] flex overflow-hidden">
      {/* Left Panel - Login Form */}
      <div className="w-full lg:w-[40%] flex flex-col items-center justify-center p-8 relative z-10">
        {/* Logo */}
        <div className="absolute top-8 left-8 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00D9FF] to-[#a855f7] flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-lg font-bold bg-gradient-to-r from-[#00D9FF] via-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
            NexScore AI
          </h1>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md"
        >
          {/* Glass Card */}
          <div
            className="bg-[rgba(17,13,26,0.75)] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-8"
          >
            <div className="flex items-center gap-4 mb-8">
              <div
                className="w-14 h-14 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #00D9FF20, #a855f710)',
                  boxShadow: '0 0 20px rgba(0, 217, 255, 0.2)',
                }}
              >
                <Fingerprint className="w-7 h-7 text-[#00D9FF]" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
                <p className="text-sm text-[#94a3b8]">Access your AI dashboard</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-sm text-[#94a3b8] mb-2 block flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/20 focus:outline-none transition-all"
                  required
                />
              </div>

              <div>
                <label className="text-sm text-[#94a3b8] mb-2 block flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-[#00D9FF] focus:ring-2 focus:ring-[#00D9FF]/20 focus:outline-none transition-all"
                  required
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full px-6 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#a855f7] text-white font-medium flex items-center justify-center gap-2"
                style={{ boxShadow: '0 0 30px rgba(0, 217, 255, 0.3)' }}
              >
                Access Dashboard →
              </motion.button>
            </form>

            <div className="mt-6 text-center">
              <button
                onClick={() => onNavigate('landing')}
                className="text-sm text-[#ec4899] hover:text-[#ec4899]/80 transition-colors"
              >
                Create an account
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Right Panel - AI Visualization */}
      <div className="hidden lg:flex w-[60%] relative bg-gradient-to-br from-[#1a0b2e] to-[#0d0515] items-center justify-center overflow-hidden">
        {/* Dot Grid Texture */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '30px 30px',
          }}
        />

        {/* Animated Glowing Circle */}
        <div className="relative">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 180, 360],
            }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
            className="w-80 h-80 rounded-full border-4 relative"
            style={{
              borderColor: 'rgba(0, 217, 255, 0.3)',
              boxShadow: '0 0 60px rgba(0, 217, 255, 0.4), inset 0 0 60px rgba(0, 217, 255, 0.2)',
            }}
          >
            {/* Pulse Waveform */}
            <motion.div
              animate={{
                opacity: [0.5, 1, 0.5],
                scale: [0.95, 1.05, 0.95],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 rounded-full"
              style={{
                background: 'radial-gradient(circle, rgba(0, 217, 255, 0.3), transparent 70%)',
              }}
            />

            {/* Inner Circle */}
            <div className="absolute inset-8 rounded-full bg-gradient-to-br from-[#00D9FF]/20 to-[#a855f7]/20 backdrop-blur-xl flex items-center justify-center">
              <Sparkles className="w-20 h-20 text-[#00D9FF]" />
            </div>
          </motion.div>

          {/* Floating Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute -top-12 -right-12 px-4 py-2 rounded-full bg-[#ec4899]/20 border border-[#ec4899]/30 backdrop-blur-xl"
          >
            <span className="text-sm font-medium text-[#ec4899]">AI Active</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="absolute -bottom-8 -left-12 px-6 py-3 rounded-xl bg-[rgba(17,13,26,0.9)] border border-white/10 backdrop-blur-xl"
          >
            <p className="text-2xl font-bold text-white">99.4%</p>
            <p className="text-xs text-[#94a3b8]">Accuracy</p>
          </motion.div>
        </div>

        {/* Bottom Status */}
        <div className="absolute bottom-8 left-0 right-0 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
            <div className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
            <span className="text-sm text-white/70">System Online</span>
            <span className="text-white/30">•</span>
            <span className="text-sm text-white/70">Processing Real-time Risk Data</span>
          </div>
        </div>
      </div>
    </div>
  );
};
