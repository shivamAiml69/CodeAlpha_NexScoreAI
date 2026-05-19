import { motion } from 'motion/react';
import { TrendingUp, CheckCircle, DollarSign, CreditCard, Database, Brain } from 'lucide-react';
import { useDashboardData } from '../hooks/useDashboardData';
import { LoadingSkeleton } from '../components/LoadingSkeleton';
import { StatCard } from '../components/StatCard';
import { GlassCard } from '../components/GlassCard';
import { IncomeChart } from '../components/charts/IncomeChart';
import { ApprovalDonut } from '../components/charts/ApprovalDonut';
import { CreditScoreChart } from '../components/charts/CreditScoreChart';
import { EmploymentChart } from '../components/charts/EmploymentChart';
import { formatCurrency, formatPercent, formatNumber } from '../utils/formatters';
import { staggerContainer, floatAnimation } from '../animations/variants';

export const Dashboard = () => {
  const { data, loading } = useDashboardData();

  if (loading || !data) {
    return <LoadingSkeleton />;
  }

  const { stats, incomeDistribution, approvalStatus, creditScoreDistribution, employmentApproval, mlModel, dataset } = data;

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Floating Orbs - Ember Gold */}
      <motion.div
        variants={floatAnimation}
        animate="animate"
        className="absolute top-20 right-40 w-96 h-96 rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, #f59e0b, transparent)' }}
      />
      <motion.div
        variants={floatAnimation}
        animate="animate"
        transition={{ delay: 1 }}
        className="absolute bottom-40 left-20 w-80 h-80 rounded-full blur-3xl opacity-20"
        style={{ background: 'radial-gradient(circle, #fb923c, transparent)' }}
      />

      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 p-8 space-y-6"
      >
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Avg Credit Score"
            value={stats.avgCreditScore.toString()}
            icon={CreditCard}
            color="#f59e0b"
            index={0}
          />
          <StatCard
            title="Approval Rate"
            value={formatPercent(stats.approvalRate)}
            icon={CheckCircle}
            color="#fb923c"
            index={1}
          />
          <StatCard
            title="Avg Income"
            value={formatCurrency(stats.avgIncome)}
            icon={TrendingUp}
            color="#ef4444"
            index={2}
          />
          <StatCard
            title="Avg Loan Amount"
            value={formatCurrency(stats.avgLoanAmount)}
            icon={DollarSign}
            color="#fbbf24"
            index={3}
          />
        </div>

        {/* Charts Row 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <IncomeChart data={incomeDistribution} index={4} />
          <ApprovalDonut data={approvalStatus} index={5} />
        </div>

        {/* Charts Row 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <CreditScoreChart data={creditScoreDistribution} index={6} />
          <EmploymentChart data={employmentApproval} index={7} />

          {/* ML Model Card - Volt Green */}
          <GlassCard index={8}>
            <div className="flex items-start gap-3 mb-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #22c55e20, #84cc1610)',
                  boxShadow: '0 0 20px rgba(34, 197, 94, 0.2)',
                }}
              >
                <Brain className="w-6 h-6 text-[#22c55e]" />
              </div>
              <div>
                <h3 className="font-semibold text-white">{mlModel.name}</h3>
                <p className="text-xs text-[#94a3b8]">Active Model</p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[#94a3b8]">Accuracy</span>
                  <span className="text-white font-medium">{formatPercent(mlModel.accuracy)}</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#22c55e] to-[#a3e635] rounded-full"
                    style={{ width: `${mlModel.accuracy}%`, boxShadow: '0 0 10px #22c55e' }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[#94a3b8]">Precision</span>
                  <span className="text-white font-medium">{formatPercent(mlModel.precision)}</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#22c55e] to-[#84cc16] rounded-full"
                    style={{ width: `${mlModel.precision}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-[#94a3b8]">F1 Score</span>
                  <span className="text-white font-medium">{formatPercent(mlModel.f1Score)}</span>
                </div>
                <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#4ade80] to-[#22c55e] rounded-full"
                    style={{ width: `${mlModel.f1Score}%` }}
                  />
                </div>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Dataset Summary - Volt Green */}
        <GlassCard index={9}>
          <div className="flex items-start gap-4">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                background: 'linear-gradient(135deg, #22c55e20, #84cc1610)',
                boxShadow: '0 0 20px rgba(34, 197, 94, 0.2)',
              }}
            >
              <Database className="w-7 h-7 text-[#22c55e]" />
            </div>

            <div className="flex-1 grid grid-cols-2 md:grid-cols-5 gap-6">
              <div>
                <p className="text-[#94a3b8] text-sm mb-1">Total Records</p>
                <p className="text-xl font-bold text-white">{formatNumber(dataset.totalRecords)}</p>
              </div>
              <div>
                <p className="text-[#94a3b8] text-sm mb-1">Features</p>
                <p className="text-xl font-bold text-white">{dataset.features}</p>
              </div>
              <div>
                <p className="text-[#94a3b8] text-sm mb-1">Training Size</p>
                <p className="text-xl font-bold text-white">{formatNumber(dataset.trainingSize)}</p>
              </div>
              <div>
                <p className="text-[#94a3b8] text-sm mb-1">Test Size</p>
                <p className="text-xl font-bold text-white">{formatNumber(dataset.testSize)}</p>
              </div>
              <div>
                <p className="text-[#94a3b8] text-sm mb-1">Last Updated</p>
                <p className="text-xl font-bold text-white">{dataset.lastUpdated}</p>
              </div>
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
};
