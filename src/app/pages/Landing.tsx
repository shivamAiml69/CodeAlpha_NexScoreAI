import { motion } from 'motion/react';
import { Brain, Shield, TrendingUp, Zap, ArrowRight } from 'lucide-react';
import { LandingNav } from '../components/LandingNav';
import { staggerContainer, fadeInUp } from '../animations/variants';

interface LandingProps {
  onNavigate: (page: string) => void;
}

export const Landing = ({ onNavigate }: LandingProps) => {
  const features = [
    {
      icon: Brain,
      title: 'Smart Predictions',
      description: 'AI-powered credit scoring with 94.2% accuracy using advanced ML models.',
      color: '#00D9FF',
    },
    {
      icon: Shield,
      title: 'Risk Detection',
      description: 'Real-time fraud detection and comprehensive risk assessment analytics.',
      color: '#a855f7',
    },
    {
      icon: TrendingUp,
      title: 'Real-time Analytics',
      description: 'Live dashboard with actionable insights and performance metrics.',
      color: '#ec4899',
    },
    {
      icon: Zap,
      title: 'Financial Insights',
      description: 'Detailed credit reports with personalized recommendations.',
      color: '#00D9FF',
    },
  ];

  return (
    <div className="min-h-screen bg-[#060408] overflow-hidden">
      <LandingNav onNavigate={onNavigate} />

      {/* Floating Background Orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            y: [0, -40, 0],
            x: [0, 30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-40 right-20 w-96 h-96 rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #00D9FF, transparent)' }}
        />
        <motion.div
          animate={{
            y: [0, 40, 0],
            x: [0, -30, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-40 left-20 w-[500px] h-[500px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #a855f7, transparent)' }}
        />
      </div>

      {/* Hero Section */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="text-center space-y-8"
        >
          <motion.div variants={fadeInUp} className="inline-flex">
            <div
              className="px-6 py-2 rounded-full border text-sm font-medium"
              style={{
                background: 'rgba(0, 217, 255, 0.1)',
                borderColor: 'rgba(0, 217, 255, 0.3)',
                color: '#00D9FF',
              }}
            >
              ✨ NexScore AI Engine
            </div>
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl md:text-7xl font-bold leading-tight"
          >
            <span className="bg-gradient-to-r from-[#00D9FF] via-[#a855f7] to-[#ec4899] bg-clip-text text-transparent">
              AI-Powered Credit
              <br />
              Intelligence Platform
            </span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            className="text-xl text-[#94a3b8] max-w-3xl mx-auto"
          >
            Transform credit decisions with machine learning. Get instant risk assessments,
            predictive analytics, and actionable insights powered by advanced AI models.
          </motion.p>

          <motion.div variants={fadeInUp} className="flex flex-wrap items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('risk-analysis')}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#a855f7] text-white font-medium flex items-center gap-2"
              style={{ boxShadow: '0 0 30px rgba(0, 217, 255, 0.3)' }}
            >
              Analyze Credit Risk
              <ArrowRight className="w-5 h-5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onNavigate('dashboard')}
              className="px-8 py-4 rounded-xl bg-white/5 border border-white/10 text-white font-medium hover:bg-white/10 transition-colors"
            >
              Generate AI Report
            </motion.button>
          </motion.div>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={fadeInUp}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="relative group"
              >
                <div
                  className="bg-[rgba(17,13,26,0.75)] backdrop-blur-xl border border-white/[0.06] rounded-2xl p-6 relative overflow-hidden"
                >
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at 50% 0%, ${feature.color}15, transparent 70%)`,
                    }}
                  />

                  <div className="relative z-10">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center mb-4"
                      style={{
                        background: `linear-gradient(135deg, ${feature.color}20, ${feature.color}10)`,
                        boxShadow: `0 0 20px ${feature.color}30`,
                      }}
                    >
                      <Icon className="w-7 h-7" style={{ color: feature.color }} />
                    </div>

                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                    <p className="text-sm text-[#94a3b8] leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};
