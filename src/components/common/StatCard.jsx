export default function StatCard({ icon: Icon, title, value, change, className = '' }) {
  const isPositive = change >= 0;
  
  return (
    <div className={`bg-white rounded-lg shadow-md border border-gray-200 p-6 hover:shadow-lg transition ${className}`}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-gray-600 text-sm font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {change !== undefined && (
            <p className={`text-sm font-medium mt-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {isPositive ? '↑' : '↓'} {Math.abs(change).toFixed(2)}%
            </p>
          )}
        </div>
        {Icon && (
          <div className="text-3xl text-blue-500">
            <Icon />
          </div>
        )}
      </div>
    </div>
  );
}
