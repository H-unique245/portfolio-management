import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell
} from 'recharts';
import Card from './common/Card';

export default function MonthlyReturnsChart({ data }) {
  const getBarColor = (value) => value >= 0 ? '#10b981' : '#ef4444';

  return (
    <Card className="w-full">
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Monthly Trading Returns</h3>
      <p className="text-gray-600 text-sm mb-6">Month-by-month performance breakdown</p>
      <ResponsiveContainer width="100%" height={380}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 60, bottom: 60 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
          <XAxis 
            dataKey="month" 
            angle={-45}
            textAnchor="end"
            height={100}
            tick={{ fill: '#6b7280', fontSize: 12 }}
          />
          <YAxis 
            tick={{ fill: '#6b7280', fontSize: 12 }}
            label={{ value: 'Returns (%)', angle: -90, position: 'insideLeft' }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              padding: '12px',
              color: '#fff'
            }}
            formatter={(value) => [`${value.toFixed(2)}%`, 'Returns']}
            labelStyle={{ color: '#fff' }}
          />
          <Bar dataKey="returns" radius={[8, 8, 0, 0]} animationDuration={800}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={getBarColor(entry.returns)} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </Card>
  );
}
