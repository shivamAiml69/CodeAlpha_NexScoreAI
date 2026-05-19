import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { GlassCard } from '../GlassCard';

interface CreditScoreChartProps {
  data: Array<{ range: string; count: number; fill: string }>;
  index?: number;
}

export const CreditScoreChart = ({ data, index = 0 }: CreditScoreChartProps) => {
  return (
    <GlassCard index={index}>
      <h3 className="text-lg font-semibold text-white mb-6">Credit Score Distribution</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <defs>
            <linearGradient id="creditVioletGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="range" stroke="#a78bfa" fontSize={11} />
          <YAxis stroke="#a78bfa" fontSize={11} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(17, 13, 26, 0.95)',
              border: '1px solid rgba(139, 92, 246, 0.3)',
              borderRadius: '8px',
              color: '#ffffff',
            }}
          />
          <Bar
            dataKey="count"
            radius={[6, 6, 0, 0]}
            fill="url(#creditVioletGradient)"
          />
        </BarChart>
      </ResponsiveContainer>
    </GlassCard>
  );
};
