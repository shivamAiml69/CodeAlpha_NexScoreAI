import { useState } from 'react';
import { motion } from 'motion/react';
import { Brain, DollarSign, TrendingUp, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';
import { GlassCard } from '../components/GlassCard';
import { useCreditScore } from '../hooks/useCreditScore';
import { ParticlesBG } from '../components/ParticlesBG';
import { fadeInUp } from '../animations/variants';

const selectStyle = {
  backgroundColor: '#1a1625',
  color: '#ffffff',
  appearance: 'none' as const,
};

export const CreditRiskAnalysis = () => {
  const { result, loading, error, predict, reset } = useCreditScore();

  const [formData, setFormData] = useState({
    annualIncome: '',
    totalSavings: '',
    totalDebt: '',
    annualExpenditure: '',
    gamblingActivity: 'No',
    hasCreditCard: 'Yes',
    hasMortgage: 'No',
    hasSavingsAccount: 'Yes',
    hasDependents: 'No',
    hasExistingDebt: 'No',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await predict({
      annualIncome: parseFloat(formData.annualIncome) || 0,
      totalSavings: parseFloat(formData.totalSavings) || 0,
      totalDebt: parseFloat(formData.totalDebt) || 0,
      annualExpenditure: parseFloat(formData.annualExpenditure) || 0,
      gamblingActivity: formData.gamblingActivity,
      hasCreditCard: formData.hasCreditCard,
      hasMortgage: formData.hasMortgage,
      hasSavingsAccount: formData.hasSavingsAccount,
      hasDependents: formData.hasDependents,
      hasExistingDebt: formData.hasExistingDebt,
    });
  };

  const handleReset = () => {
    reset();
    setFormData({ annualIncome: '', totalSavings: '', totalDebt: '', annualExpenditure: '', gamblingActivity: 'No', hasCreditCard: 'Yes', hasMortgage: 'No', hasSavingsAccount: 'Yes', hasDependents: 'No', hasExistingDebt: 'No' });
  };

  const scoreColor = result
    ? result.predictedScore >= 750 ? '#22c55e'
    : result.predictedScore >= 650 ? '#06b6d4'
    : result.predictedScore >= 550 ? '#f59e0b'
    : '#ef4444'
    : '#a855f7';

  const riskWidth = result
    ? result.riskCategory === 'Low Risk' ? 25
    : result.riskCategory === 'Moderate Risk' ? 55
    : 85
    : 0;

  return (
    <div className="relative min-h-screen overflow-hidden">
      <ParticlesBG colors={['#a855f7', '#ec4899', '#8b5cf6']} />

      <div className="relative z-10 p-8 space-y-8">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-[#a855f7]/20 to-[#ec4899]/20 border border-[#a855f7]/30 backdrop-blur-xl">
            <Brain className="w-5 h-5 text-[#a855f7]" />
            <span className="text-sm font-medium text-white">Credit Score Prediction — AI-Powered Analysis</span>
          </div>
        </motion.div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Form */}
            <motion.div variants={fadeInUp} initial="hidden" animate="visible">
              <GlassCard>
                <h2 className="text-xl font-bold text-white mb-6">Financial Assessment</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Financial Profile */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#a855f7] to-transparent" />
                      <span className="text-sm text-[#a855f7] font-medium">Financial Profile</span>
                      <div className="h-px flex-1 bg-gradient-to-r from-[#a855f7] via-transparent to-transparent" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { key: 'annualIncome', label: 'Annual Income ($)', icon: DollarSign, placeholder: '60000' },
                        { key: 'totalSavings', label: 'Total Savings ($)', icon: TrendingUp, placeholder: '25000' },
                        { key: 'totalDebt', label: 'Total Debt ($)', icon: DollarSign, placeholder: '5000' },
                        { key: 'annualExpenditure', label: 'Annual Expenditure ($)', icon: DollarSign, placeholder: '40000' },
                      ].map(({ key, label, icon: Icon, placeholder }) => (
                        <div key={key}>
                          <label className="text-sm text-[#94a3b8] mb-2 flex items-center gap-2">
                            <Icon className="w-4 h-4" /> {label}
                          </label>
                          <input type="number"
                            value={formData[key as keyof typeof formData]}
                            onChange={(e) => setFormData({ ...formData, [key]: e.target.value })}
                            className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-[#a855f7] focus:ring-2 focus:ring-[#a855f7]/20 focus:outline-none transition-all"
                            placeholder={placeholder} required />
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Financial Categories */}
                  <div>
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#a855f7] to-transparent" />
                      <span className="text-sm text-[#a855f7] font-medium">Financial Categories</span>
                      <div className="h-px flex-1 bg-gradient-to-r from-[#a855f7] via-transparent to-transparent" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm text-[#94a3b8] mb-2 block">Gambling Activity</label>
                        <select value={formData.gamblingActivity}
                          onChange={(e) => setFormData({ ...formData, gamblingActivity: e.target.value })}
                          style={selectStyle}
                          className="w-full px-4 py-3 border border-white/10 rounded-xl focus:border-[#a855f7] focus:ring-2 focus:ring-[#a855f7]/20 focus:outline-none transition-all">
                          <option value="No">No Gambling</option>
                          <option value="Sometimes">Sometimes</option>
                          <option value="Yes">Yes (High)</option>
                        </select>
                      </div>
                      {[
                        { key: 'hasCreditCard', label: 'Has Credit Card' },
                        { key: 'hasMortgage', label: 'Has Mortgage' },
                        { key: 'hasSavingsAccount', label: 'Has Savings Account' },
                        { key: 'hasDependents', label: 'Has Dependents' },
                        { key: 'hasExistingDebt', label: 'Has Existing Debt' },
                      ].map((field) => (
                        <div key={field.key}>
                          <label className="text-sm text-[#94a3b8] mb-2 block">{field.label}</label>
                          <select value={formData[field.key as keyof typeof formData]}
                            onChange={(e) => setFormData({ ...formData, [field.key]: e.target.value })}
                            style={selectStyle}
                            className="w-full px-4 py-3 border border-white/10 rounded-xl focus:border-[#a855f7] focus:ring-2 focus:ring-[#a855f7]/20 focus:outline-none transition-all">
                            <option value="Yes">Yes</option>
                            <option value="No">No</option>
                          </select>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-[#a855f7]/10 to-[#ec4899]/10 border border-[#a855f7]/20 rounded-xl p-4">
                    <div className="flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-[#a855f7] flex-shrink-0 mt-0.5" />
                      <p className="text-sm text-[#94a3b8]">Uses credit_score.csv dataset (1,000 profiles) to predict credit score and default risk using Random Forest models.</p>
                    </div>
                  </div>

                  {error && (
                    <div className="bg-[#ef4444]/10 border border-[#ef4444]/30 rounded-xl p-4">
                      <p className="text-sm text-[#ef4444]">⚠ {error} — Make sure the Flask backend is running on port 5000.</p>
                    </div>
                  )}

                  <div className="flex gap-4">
                    <motion.button whileHover={{ scale: 1.02, y: -2 }} whileTap={{ scale: 0.98 }}
                      type="submit" disabled={loading}
                      className="flex-1 px-6 py-4 rounded-xl bg-gradient-to-r from-[#ec4899] to-[#a855f7] text-white font-medium disabled:opacity-60"
                      style={{ boxShadow: '0 0 30px rgba(236,72,153,0.3)' }}>
                      {loading ? 'Processing...' : 'Predict Credit Score'}
                    </motion.button>
                    {result && (
                      <button type="button" onClick={handleReset}
                        className="px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white hover:bg-white/10 transition-colors">
                        Clear & Reset
                      </button>
                    )}
                  </div>
                </form>
              </GlassCard>
            </motion.div>

            {/* Results */}
            <motion.div variants={fadeInUp} initial="hidden" animate="visible" transition={{ delay: 0.2 }}>
              <GlassCard>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #a855f720, #ec489910)', boxShadow: '0 0 20px rgba(168,85,247,0.2)' }}>
                    <Sparkles className="w-6 h-6 text-[#a855f7]" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-white">Prediction Results</h2>
                    <p className="text-sm text-[#94a3b8]">AI-Generated Credit Assessment</p>
                  </div>
                </div>

                {!result && !loading && (
                  <div className="flex flex-col items-center justify-center py-20 text-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#a855f7]/20 to-[#ec4899]/20 flex items-center justify-center mb-6">
                      <Brain className="w-10 h-10 text-[#a855f7]" />
                    </div>
                    <p className="text-white font-medium mb-2">Ready to Analyze</p>
                    <p className="text-sm text-[#94a3b8] max-w-xs">Fill out the financial assessment form to receive your credit score prediction</p>
                  </div>
                )}

                {loading && (
                  <div className="flex flex-col items-center justify-center py-20">
                    <div className="relative mb-6">
                      <div className="w-32 h-32 rounded-full border-4 border-white/10 animate-pulse" />
                      <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#a855f7] animate-spin" style={{ animationDuration: '1s' }} />
                    </div>
                    <p className="text-white font-medium mb-2">AI Processing</p>
                    <p className="text-sm text-[#94a3b8]">Analyzing financial profile...</p>
                  </div>
                )}

                {result && !loading && (
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
                    {/* Score Ring */}
                    <div className="text-center py-6">
                      <div className="inline-flex items-center justify-center w-44 h-44 rounded-full relative"
                        style={{ background: `conic-gradient(${scoreColor} ${(result.predictedScore / 850) * 360}deg, rgba(255,255,255,0.05) 0deg)`, padding: '6px' }}>
                        <div className="w-full h-full rounded-full flex flex-col items-center justify-center"
                          style={{ background: '#0d0a1a', boxShadow: `0 0 40px ${scoreColor}44` }}>
                          <div className="text-4xl font-bold" style={{ color: scoreColor }}>{result.predictedScore}</div>
                          <div className="text-xs text-[#94a3b8] mt-1">Credit Score</div>
                          <div className="text-sm font-semibold mt-1" style={{ color: scoreColor }}>{result.rating}</div>
                        </div>
                      </div>
                    </div>

                    {/* Risk Badge */}
                    <div className="text-center">
                      <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${
                        result.riskCategory === 'Low Risk' ? 'bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/30'
                        : result.riskCategory === 'Moderate Risk' ? 'bg-[#f59e0b]/20 text-[#f59e0b] border border-[#f59e0b]/30'
                        : 'bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/30'
                      }`}>
                        {result.riskCategory === 'Low Risk' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                        <span className="font-semibold">{result.riskCategory}</span>
                      </div>
                    </div>

                    {/* Default Risk Meter */}
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-[#94a3b8]">Default Risk</span>
                        <span className="font-semibold text-white">{result.defaultRisk?.toFixed(1)}%</span>
                      </div>
                      <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                        <motion.div className="h-full rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${riskWidth}%` }}
                          transition={{ duration: 1, ease: 'easeOut' }}
                          style={{
                            background: riskWidth < 30 ? 'linear-gradient(90deg,#22c55e,#10b981)' : riskWidth < 60 ? 'linear-gradient(90deg,#f59e0b,#fb923c)' : 'linear-gradient(90deg,#ef4444,#dc2626)',
                            boxShadow: riskWidth < 30 ? '0 0 10px #22c55e' : riskWidth < 60 ? '0 0 10px #f59e0b' : '0 0 10px #ef4444',
                          }} />
                      </div>
                    </div>

                    {/* Score Info */}
                    <div className="grid grid-cols-2 gap-4 text-center">
                      {[
                        { label: 'Score Range', value: result.predictedScore >= 750 ? '750–850' : result.predictedScore >= 650 ? '650–749' : result.predictedScore >= 550 ? '550–649' : '300–549' },
                        { label: 'Rating', value: result.rating },
                      ].map(({ label, value }) => (
                        <div key={label} className="bg-white/5 rounded-xl p-4 border border-white/10">
                          <p className="text-xs text-[#94a3b8] mb-1">{label}</p>
                          <p className="text-sm font-bold text-white">{value}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};
