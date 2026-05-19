import { useState } from 'react';
import { motion } from 'motion/react';
import { User, DollarSign, Briefcase, CreditCard, Sparkles, AlertCircle, CheckCircle2, Calendar, Clock } from 'lucide-react';
import { useLoanPrediction } from '../hooks/useLoanPrediction';
import { GlassCard } from '../components/GlassCard';
import { GradientButton } from '../components/GradientButton';
import { AnimatedRing } from '../components/AnimatedRing';
import { formatCurrency, formatPercent } from '../utils/formatters';
import { floatAnimation } from '../animations/variants';

export const LoanEligibility = () => {
  const { result, loading, predict, reset } = useLoanPrediction();

  const [formData, setFormData] = useState({
    name: '',
    age: '',
    creditScore: '',
    income: '',
    loanAmount: '',
    loanTerm: '12',
    employment: 'Employed',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await predict({
      Age: parseInt(formData.age),
      Credit_Score: parseInt(formData.creditScore),
      Income: parseFloat(formData.income),
      Loan_Amount: parseFloat(formData.loanAmount),
      Loan_Term: parseInt(formData.loanTerm),
      Employment_Status: formData.employment,
    });
  };

  const handleReset = () => {
    reset();
    setFormData({ name: '', age: '', creditScore: '', income: '', loanAmount: '', loanTerm: '12', employment: 'Employed' });
  };

  const selectStyle = {
    backgroundColor: '#1a1625',
    color: '#ffffff',
    appearance: 'none' as const,
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <motion.div variants={floatAnimation} animate="animate"
        className="absolute top-40 right-60 w-80 h-80 rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, #06b6d4, transparent)' }} />
      <motion.div variants={floatAnimation} animate="animate" transition={{ delay: 1.5 }}
        className="absolute bottom-20 left-40 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, #ec4899, transparent)' }} />
      <motion.div variants={floatAnimation} animate="animate" transition={{ delay: 3 }}
        className="absolute top-60 left-60 w-72 h-72 rounded-full blur-3xl opacity-15"
        style={{ background: 'radial-gradient(circle, #10b981, transparent)' }} />

      <div className="relative z-10 p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Form */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <GlassCard>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #06b6d420, #10b98110)', boxShadow: '0 0 20px rgba(6,182,212,0.2)' }}>
                  <User className="w-6 h-6 text-[#06b6d4]" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">Loan Application</h2>
                  <p className="text-sm text-[#94a3b8]">AI-Powered Eligibility Check</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Info */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#06b6d4] to-transparent" />
                    <span className="text-sm text-[#06b6d4] font-medium">Personal Information</span>
                    <div className="h-px flex-1 bg-gradient-to-r from-[#06b6d4] via-transparent to-transparent" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="text-sm text-[#94a3b8] mb-2 block">Full Name</label>
                      <input type="text" value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/20 focus:outline-none transition-all"
                        placeholder="John Doe" required />
                    </div>
                    <div>
                      <label className="text-sm text-[#94a3b8] mb-2 flex items-center gap-2">
                        <Calendar className="w-4 h-4" /> Age
                      </label>
                      <input type="number" value={formData.age}
                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/20 focus:outline-none transition-all"
                        placeholder="30" min="18" max="100" required />
                    </div>
                    <div>
                      <label className="text-sm text-[#94a3b8] mb-2 flex items-center gap-2">
                        <Briefcase className="w-4 h-4" /> Employment
                      </label>
                      <select value={formData.employment}
                        onChange={(e) => setFormData({ ...formData, employment: e.target.value })}
                        style={selectStyle}
                        className="w-full px-4 py-3 border border-white/10 rounded-xl focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/20 focus:outline-none transition-all">
                        <option value="Employed">Employed</option>
                        <option value="Self-Employed">Self-Employed</option>
                        <option value="Unemployed">Unemployed</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Financial Details */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#06b6d4] to-transparent" />
                    <span className="text-sm text-[#06b6d4] font-medium">Financial Details</span>
                    <div className="h-px flex-1 bg-gradient-to-r from-[#06b6d4] via-transparent to-transparent" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-sm text-[#94a3b8] mb-2 flex items-center gap-2">
                        <CreditCard className="w-4 h-4" /> Credit Score
                      </label>
                      <input type="number" value={formData.creditScore}
                        onChange={(e) => setFormData({ ...formData, creditScore: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/20 focus:outline-none transition-all"
                        placeholder="300–850" min="300" max="850" required />
                    </div>
                    <div>
                      <label className="text-sm text-[#94a3b8] mb-2 flex items-center gap-2">
                        <DollarSign className="w-4 h-4" /> Annual Income ($)
                      </label>
                      <input type="number" value={formData.income}
                        onChange={(e) => setFormData({ ...formData, income: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/20 focus:outline-none transition-all"
                        placeholder="50000" min="0" required />
                    </div>
                    <div>
                      <label className="text-sm text-[#94a3b8] mb-2 flex items-center gap-2">
                        <DollarSign className="w-4 h-4" /> Loan Amount ($)
                      </label>
                      <input type="number" value={formData.loanAmount}
                        onChange={(e) => setFormData({ ...formData, loanAmount: e.target.value })}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/20 focus:outline-none transition-all"
                        placeholder="10000" min="0" required />
                    </div>
                    <div>
                      <label className="text-sm text-[#94a3b8] mb-2 flex items-center gap-2">
                        <Clock className="w-4 h-4" /> Loan Term (months)
                      </label>
                      <select value={formData.loanTerm}
                        onChange={(e) => setFormData({ ...formData, loanTerm: e.target.value })}
                        style={selectStyle}
                        className="w-full px-4 py-3 border border-white/10 rounded-xl focus:border-[#06b6d4] focus:ring-2 focus:ring-[#06b6d4]/20 focus:outline-none transition-all">
                        <option value="6">6 months</option>
                        <option value="12">12 months</option>
                        <option value="24">24 months</option>
                        <option value="36">36 months</option>
                        <option value="48">48 months</option>
                        <option value="60">60 months</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4">
                  <GradientButton disabled={loading} loading={loading} className="flex-1">
                    {loading ? 'Analyzing...' : 'Check Eligibility'}
                  </GradientButton>
                  {result && (
                    <button type="button" onClick={handleReset}
                      className="px-6 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-all">
                      Reset
                    </button>
                  )}
                </div>
              </form>
            </GlassCard>
          </motion.div>

          {/* Right: AI Results */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <GlassCard>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center relative overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, #06b6d420, #ec489910)' }}>
                  <Sparkles className="w-6 h-6 text-[#06b6d4] relative z-10" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white">AI Assessment</h2>
                  <p className="text-sm text-[#94a3b8]">Real-time Eligibility Analysis</p>
                </div>
              </div>

              {!result && !loading && (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#06b6d4]/20 to-[#ec4899]/20 flex items-center justify-center mb-6">
                    <Sparkles className="w-10 h-10 text-[#06b6d4]" />
                  </div>
                  <p className="text-white font-medium mb-2">Ready to Analyze</p>
                  <p className="text-sm text-[#94a3b8] max-w-xs">Fill out the application form to receive your AI-powered eligibility assessment</p>
                </div>
              )}

              {loading && (
                <div className="flex flex-col items-center justify-center py-20">
                  <div className="relative">
                    <div className="w-32 h-32 rounded-full border-4 border-white/10 animate-pulse" />
                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[#06b6d4] animate-spin" style={{ animationDuration: '1s' }} />
                  </div>
                  <p className="text-white font-medium mt-6 mb-2">AI Processing</p>
                  <p className="text-sm text-[#94a3b8]">Analyzing your application...</p>
                </div>
              )}

              {result && !loading && (
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="space-y-6">
                  <div className="flex justify-center">
                    <AnimatedRing progress={result.approval_probability} color={result.approved ? '#06b6d4' : '#ec4899'} />
                  </div>
                  <div className="text-center">
                    <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${result.approved ? 'bg-[#06b6d4]/20 text-[#06b6d4] border border-[#06b6d4]/30' : 'bg-[#ec4899]/20 text-[#ec4899] border border-[#ec4899]/30'}`}>
                      {result.approved ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
                      <span className="font-semibold">{result.approved ? 'Loan Approved' : 'Not Approved'}</span>
                    </div>
                  </div>

                  {/* Risk Meter */}
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-[#94a3b8]">Risk Level</span>
                      <span className="font-semibold" style={{ color: result.risk_level === 'Low' ? '#22c55e' : result.risk_level === 'Medium' ? '#f59e0b' : '#ef4444' }}>
                        {result.risk_level}
                      </span>
                    </div>
                    <div className="h-3 bg-white/5 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{
                        width: `${result.risk_level === 'Low' ? 33 : result.risk_level === 'Medium' ? 66 : 100}%`,
                        background: result.risk_level === 'Low' ? 'linear-gradient(90deg,#22c55e,#10b981)' : result.risk_level === 'Medium' ? 'linear-gradient(90deg,#f59e0b,#fb923c)' : 'linear-gradient(90deg,#ef4444,#dc2626)',
                        boxShadow: result.risk_level === 'Low' ? '0 0 10px #22c55e' : result.risk_level === 'Medium' ? '0 0 10px #f59e0b' : '0 0 10px #ef4444',
                      }} />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <p className="text-xs text-[#94a3b8] mb-1">Approval Probability</p>
                      <p className="text-lg font-bold text-white">{result.approval_probability}%</p>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                      <p className="text-xs text-[#94a3b8] mb-1">DTI Ratio</p>
                      <p className="text-lg font-bold text-white">{result.dti_ratio}%</p>
                    </div>
                  </div>

                  {/* Recommendations */}
                  {result.recommendations && result.recommendations.length > 0 && (
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-3">AI Recommendations</h4>
                      <div className="space-y-2">
                        {result.recommendations.map((rec, i) => (
                          <div key={i} className={`p-3 rounded-lg border ${rec.type === 'positive' ? 'bg-[#22c55e]/10 border-[#22c55e]/20' : 'bg-[#f59e0b]/10 border-[#f59e0b]/20'}`}>
                            <p className={`text-xs font-semibold mb-1 ${rec.type === 'positive' ? 'text-[#22c55e]' : 'text-[#f59e0b]'}`}>{rec.title}</p>
                            <p className="text-xs text-[#94a3b8]">{rec.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
};
