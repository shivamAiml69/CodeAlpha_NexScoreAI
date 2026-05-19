import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { GlassCard } from '../GlassCard';

interface ApprovalDonutProps {
  data: Array<{ name: string; value: number; fill: string }>;
  index?: number;
}

const CustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name }: any) => {
  if (percent < 0.05) return null;
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

export const ApprovalDonut = ({ data, index = 0 }: ApprovalDonutProps) => {
  // Fix: use visible colors — gold for approved, slate-blue for rejected
  const fixedData = data.map((d) => ({
    ...d,
    fill: d.name === 'Approved' ? '#fbbf24' : '#475569',
  }));

  const total = fixedData.reduce((sum, d) => sum + d.value, 0);

  return (
    <GlassCard index={index}>
      <h3 className="text-lg font-semibold text-white mb-1">Approval Rate</h3>
      <p className="text-sm text-[#94a3b8] mb-4">
        {fixedData[0]?.value ?? 0} approved / {fixedData[1]?.value ?? 0} rejected
      </p>

      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Pie
            data={fixedData}
            cx="50%"
            cy="50%"
            innerRadius={65}
            outerRadius={100}
            dataKey="value"
            paddingAngle={3}
            labelLine={false}
            label={CustomLabel}
          >
            {fixedData.map((entry, i) => (
              <Cell
                key={`cell-${i}`}
                fill={entry.fill}
                style={{
                  filter: entry.name === 'Approved'
                    ? 'drop-shadow(0 0 8px rgba(251,191,36,0.6))'
                    : 'drop-shadow(0 0 4px rgba(71,85,105,0.4))',
                }}
              />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(13,10,26,0.95)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '10px',
              color: '#fff',
            }}
            formatter={(value: number, name: string) => [
              `${value} (${total > 0 ? ((value / total) * 100).toFixed(1) : 0}%)`,
              name,
            ]}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            iconType="circle"
            formatter={(value) => (
              <span style={{ color: value === 'Approved' ? '#fbbf24' : '#94a3b8', fontSize: '13px' }}>
                {value}
              </span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      {/* Center label overlay */}
      <div className="text-center -mt-4">
        <span className="text-2xl font-bold" style={{ color: '#fbbf24' }}>
          {total > 0 ? ((fixedData[0]?.value / total) * 100).toFixed(1) : 0}%
        </span>
        <span className="text-sm text-[#94a3b8] ml-2">Approved</span>
      </div>
    </GlassCard>
  );
};
