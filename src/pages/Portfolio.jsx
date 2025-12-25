import { useState, useEffect } from 'react';
import StatCard from '../components/common/StatCard';
import MonthlyReturnsChart from '../components/MonthlyReturnsChart';
import EquityCurveChart from '../components/EquityCurveChart';
import ReturnsTable from '../components/ReturnsTable';
import Card from '../components/common/Card';
import { parsePortfolioExcel, calculateMetrics, generateEquityCurveData, generateYearlyStats } from '../utils/excelParser';

export default function Portfolio() {
  const [allPortfolioData, setAllPortfolioData] = useState(null);
  const [filteredData, setFilteredData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [metrics, setMetrics] = useState(null);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  useEffect(() => {
    const loadExcelData = async () => {
      try {
        setLoading(true);
        const excelData = await parsePortfolioExcel('/React Assignment Historical NAV Report.xlsx');
        console.log('Loaded Excel data:', excelData);
        
        // Get the main data sheet (usually the first sheet with NAV data)
        const navSheetName = Object.keys(excelData)[0];
        const navData = excelData[navSheetName];
        
        if (navData && navData.length > 0) {
          // Sort data by date
          const sortedData = [...navData].sort((a, b) => {
            const dateA = new Date(a['NAV Date']);
            const dateB = new Date(b['NAV Date']);
            return dateA - dateB;
          });

          setAllPortfolioData(sortedData);
          setFilteredData(sortedData);

          // Set default date range (first and last dates)
          if (sortedData.length > 0) {
            setStartDate(sortedData[0]['NAV Date']);
            setEndDate(sortedData[sortedData.length - 1]['NAV Date']);
          }

          const calculatedMetrics = calculateMetrics(sortedData);
          setMetrics(calculatedMetrics);
        }
      } catch (err) {
        console.error('Error loading portfolio data:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadExcelData();
  }, []);

  // Handle date filtering
  const handleDateFilter = () => {
    if (!allPortfolioData) return;

    let filtered = allPortfolioData;

    if (startDate) {
      const start = new Date(startDate);
      filtered = filtered.filter((row) => new Date(row['NAV Date']) >= start);
    }

    if (endDate) {
      const end = new Date(endDate);
      filtered = filtered.filter((row) => new Date(row['NAV Date']) <= end);
    }

    setFilteredData(filtered);

    if (filtered.length > 0) {
      const filteredMetrics = calculateMetrics(filtered);
      setMetrics(filteredMetrics);
    }
  };

  // Reset filters
  const handleResetFilters = () => {
    if (allPortfolioData) {
      setFilteredData(allPortfolioData);
      setStartDate(allPortfolioData[0]['NAV Date']);
      setEndDate(allPortfolioData[allPortfolioData.length - 1]['NAV Date']);
      const calculatedMetrics = calculateMetrics(allPortfolioData);
      setMetrics(calculatedMetrics);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto mb-4 border-b-2 border-blue-600 rounded-full animate-spin"></div>
          <p className="text-gray-600">Loading portfolio data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <Card className="max-w-md">
          <div className="mb-2 font-semibold text-red-600">Error Loading Data</div>
          <p className="text-gray-600">{error}</p>
        </Card>
      </div>
    );
  }

  if (!metrics || !filteredData) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <Card className="max-w-md">
          <p className="text-gray-600">No portfolio data available</p>
        </Card>
      </div>
    );
  }

  const equityData = generateEquityCurveData(filteredData).filter((_, i) => i % Math.max(1, Math.floor(filteredData.length / 100)) === 0);
  const yearlyData = generateYearlyStats(filteredData);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-6 py-12 mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-2 text-4xl font-bold text-gray-900">Portfolio Overview</h1>
          <p className="text-lg text-gray-600">NAV-based portfolio performance and analytics</p>
        </div>

        {/* Date Filter Section */}
        <Card className="w-full mb-8">
          <div className="flex flex-col items-end gap-4 md:flex-row">
            <div className="flex-1">
              <label className="block mb-2 text-sm font-semibold text-gray-900">From Date</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex-1">
              <label className="block mb-2 text-sm font-semibold text-gray-900">To Date</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleDateFilter}
                className="px-6 py-2 font-semibold text-white transition bg-blue-600 rounded-lg hover:bg-blue-700"
              >
                Filter
              </button>
              <button
                onClick={handleResetFilters}
                className="px-6 py-2 font-semibold text-white transition bg-gray-400 rounded-lg hover:bg-gray-500"
              >
                Reset
              </button>
            </div>
          </div>
          <p className="mt-3 text-sm text-gray-500">
            Showing {filteredData.length} records out of {allPortfolioData?.length || 0} total
          </p>
        </Card>

        {/* Key Metrics Dashboard */}
        <div className="grid grid-cols-1 gap-6 mb-12 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Return"
            value={`${metrics.totalReturn.toFixed(2)}%`}
            change={metrics.totalReturn / 100}
          />
          <StatCard
            title="Starting NAV"
            value={`₹${metrics.startNav.toFixed(2)}`}
            change={0}
          />
          <StatCard
            title="Current NAV"
            value={`₹${metrics.endNav.toFixed(2)}`}
            change={metrics.totalReturn / 100}
          />
          <StatCard
            title="Data Points"
            value={filteredData.length}
            change={0}
          />
        </div>

        {/* Charts Section */}
        <div className="mb-12 space-y-8">
          {metrics.monthlyReturns && metrics.monthlyReturns.length > 0 && (
            <MonthlyReturnsChart data={metrics.monthlyReturns.slice(-12)} />
          )}
          {equityData.length > 0 && (
            <EquityCurveChart data={equityData} />
          )}
        </div>

        {/* Tables Section */}
        <div className="space-y-8">
          {yearlyData.length > 0 && (
            <ReturnsTable yearlyData={yearlyData} />
          )}
          
          {/* NAV History Table */}
          <Card className="w-full">
            <div className="mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Historical NAV Data</h3>
              <p className="mt-1 text-sm text-gray-500">Complete NAV history with returns</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b-2 border-gray-300 bg-gray-50">
                    <th className="px-4 py-3 font-bold text-left text-gray-900">NAV Date</th>
                    <th className="px-4 py-3 font-bold text-right text-gray-900">NAV (Rs)</th>
                    <th className="px-4 py-3 font-bold text-right text-gray-900">Returns (%)</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.slice(-20).reverse().map((row, idx) => {
                    const returns = ((parseFloat(row['NAV (Rs)']) - metrics.startNav) / metrics.startNav) * 100;
                    return (
                      <tr key={idx} className="transition border-b border-gray-200 hover:bg-blue-50">
                        <td className="px-4 py-3 font-medium text-gray-900">{row['NAV Date']}</td>
                        <td className="px-4 py-3 font-semibold text-right text-gray-900">
                          ₹{parseFloat(row['NAV (Rs)']).toFixed(2)}
                        </td>
                        <td className={`text-right py-3 px-4 font-semibold ${returns >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {returns >= 0 ? '+' : ''}{returns.toFixed(2)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-center text-gray-500">Showing last 20 entries out of {filteredData.length} total filtered records</p>
          </Card>
        </div>
      </div>
    </div>
  );
}
