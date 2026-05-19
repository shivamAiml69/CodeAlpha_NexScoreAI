import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { GlassCard } from '../GlassCard';

interface EmploymentChartProps {
  data: Array<{ type: string; approved: number; rejected: number; fill: string }>;
  index?: number;
}

export const EmploymentChart = ({ data, index = 0 }: EmploymentChartProps) => {
  return (
    <GlassCard index={index}>
      <h3 className="text-lg font-semibold text-white mb-6">Approval by Employment</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
          <XAxis dataKey="type" stroke="#fb7185" fontSize={11} />
          <YAxis stroke="#fb7185" fontSize={11} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(17, 13, 26, 0.95)',
              border: '1px solid rgba(236, 72, 153, 0.3)',
              borderRadius: '8px',
              color: '#ffffff',
            }}
          />
          <Legend
            wrapperStyle={{ color: '#94a3b8', fontSize: '12px' }}
          />
          <Bar dataKey="approved" stackId="a" fill="#ec4899" radius={[0, 0, 0, 0]} name="Approved" />
          <Bar dataKey="rejected" stackId="a" fill="#f97316" radius={[6, 6, 0, 0]} name="Rejected" />
        </BarChart>
      </ResponsiveContainer>
    </GlassCard>
  );
};
