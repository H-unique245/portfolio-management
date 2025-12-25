import Card from './common/Card';

export default function ReturnsTable({ yearlyData }) {
  if (!yearlyData || yearlyData.length === 0) {
    return (
      <Card className="w-full">
        <p className="text-gray-500">No yearly data available</p>
      </Card>
    );
  }

  return (
    <Card className="w-full">
      <h3 className="mb-2 text-2xl font-bold text-gray-900">Year-on-Year Performance Metrics</h3>
      <p className="mb-6 text-sm text-gray-600">Annual statistics and risk-adjusted returns</p>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-gray-300 bg-gray-50">
              <th className="px-4 py-4 text-sm font-bold text-left text-gray-900">Year</th>
              <th className="px-4 py-4 text-sm font-bold text-right text-gray-900">Returns (%)</th>
              <th className="px-4 py-4 text-sm font-bold text-right text-gray-900">High (Rs)</th>
              <th className="px-4 py-4 text-sm font-bold text-right text-gray-900">Low (Rs)</th>
              <th className="px-4 py-4 text-sm font-bold text-right text-gray-900">Volatility (%)</th>
            </tr>
          </thead>
          <tbody>
            {yearlyData.map((year, idx) => (
              <tr key={idx} className="transition border-b border-gray-200 hover:bg-blue-50">
                <td className="px-4 py-4 font-semibold text-gray-900">{year.year}</td>
                <td className={`text-right py-4 px-4 font-bold text-lg ${
                  year.returns >= 0 
                    ? 'text-green-600 bg-green-50' 
                    : 'text-red-600 bg-red-50'
                }`}>
                  {year.returns >= 0 ? '+' : ''}{(year.returns || 0).toFixed(2)}%
                </td>
                <td className="px-4 py-4 font-medium text-right text-gray-700">₹{(year.high || 0).toFixed(2)}</td>
                <td className="px-4 py-4 font-medium text-right text-gray-700">₹{(year.low || 0).toFixed(2)}</td>
                <td className="px-4 py-4 font-semibold text-right text-gray-700">{(year.volatility || 0).toFixed(2)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
