import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { GlassCard } from '../GlassCard';

interface IncomeChartProps {
  data: Array<{ range: string; count: number; fill: string }>;
  index?: number;
}

export const IncomeChart = ({ data, index = 0 }: IncomeChartProps) => {
  return (
    <GlassCard index={index}>
      <h3 className="text-lg font-semibold text-white mb-6">Income Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <defs>
            <linearGradient id="incomeAmberGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#ef4444" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="range" stroke="#94a3b8" fontSize={12} />
          <YAxis stroke="#94a3b8" fontSize={12} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(17, 13, 26, 0.95)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '8px',
              color: '#ffffff',
            }}
          />
          <Bar
            dataKey="count"
            radius={[8, 8, 0, 0]}
            fill="url(#incomeAmberGradient)"
          />
        </BarChart>
      </ResponsiveContainer>
    </GlassCard>
  );
};
