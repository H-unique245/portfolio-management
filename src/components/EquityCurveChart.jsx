import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart,
  Area
} from 'recharts';
import Card from './common/Card';

export default function EquityCurveChart({ data }) {
  return (
    <Card className="w-full">
      <h3 className="text-2xl font-bold text-gray-900 mb-2">Equity Curve & Drawdown</h3>
      <p className="text-gray-600 text-sm mb-6">Portfolio value growth and maximum drawdown over time</p>
      <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={data} margin={{ top: 20, right: 60, left: 60, bottom: 20 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
          <XAxis 
            dataKey="date" 
            tick={{ fill: '#6b7280', fontSize: 12 }}
          />
          <YAxis 
            yAxisId="left" 
            tick={{ fill: '#6b7280', fontSize: 12 }}
            label={{ value: 'Equity Value ($)', angle: -90, position: 'insideLeft' }}
          />
          <YAxis 
            yAxisId="right" 
            orientation="right"
            tick={{ fill: '#6b7280', fontSize: 12 }}
            label={{ value: 'Drawdown (%)', angle: 90, position: 'insideRight' }}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: '#1f2937',
              border: '1px solid #374151',
              borderRadius: '8px',
              padding: '12px',
              color: '#fff'
            }}
            formatter={(value, name) => {
              if (name === 'Equity ($)') return [`$${value.toLocaleString()}`, name];
              return [`${value.toFixed(2)}%`, name];
            }}
            labelStyle={{ color: '#fff' }}
          />
          <Legend 
            wrapperStyle={{ paddingTop: '20px' }}
            iconType="line"
          />
          <Area 
            yAxisId="right"
            type="monotone" 
            dataKey="drawdown" 
            fill="#fee2e2" 
            stroke="#dc2626" 
            strokeWidth={1}
            fillOpacity={0.6}
            name="Drawdown (%)"
          />
          <Line 
            yAxisId="left"
            type="monotone" 
            dataKey="equity" 
            stroke="#0066cc" 
            strokeWidth={3}
            dot={false}
            isAnimationActive={true}
            name="Equity ($)"
          />
        </ComposedChart>
      </ResponsiveContainer>
    </Card>
  );
}
