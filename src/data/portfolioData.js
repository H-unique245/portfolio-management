// Sample portfolio data - will be replaced with Excel import later
export const monthlyReturnsData = [
  { month: 'Jan', returns: 2.5, benchmark: 1.8 },
  { month: 'Feb', returns: 1.8, benchmark: 2.1 },
  { month: 'Mar', returns: 3.2, benchmark: 2.5 },
  { month: 'Apr', returns: -0.5, benchmark: 0.3 },
  { month: 'May', returns: 4.1, benchmark: 3.2 },
  { month: 'Jun', returns: 2.9, benchmark: 2.4 },
  { month: 'Jul', returns: 5.2, benchmark: 4.1 },
  { month: 'Aug', returns: 1.5, benchmark: 1.2 },
  { month: 'Sep', returns: 2.8, benchmark: 2.6 },
  { month: 'Oct', returns: 3.5, benchmark: 2.9 },
  { month: 'Nov', returns: 2.1, benchmark: 1.8 },
  { month: 'Dec', returns: 4.3, benchmark: 3.7 },
];

export const equityCurveData = Array.from({ length: 365 }, (_, i) => {
  const date = new Date(2024, 0, 1);
  date.setDate(date.getDate() + i);
  const baseEquity = 100000;
  const randomWalk = Math.random() * 4 - 2;
  const trend = i * 50;
  const equity = baseEquity + trend + randomWalk * 500;
  const maxEquity = baseEquity + trend + randomWalk * 400;
  const drawdown = ((equity - maxEquity) / maxEquity) * 100;
  
  return {
    date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    equity: Math.round(equity),
    drawdown: Math.max(-15, drawdown),
    maxEquity: Math.round(maxEquity),
  };
});

export const yearlyReturnsData = [
  {
    year: 2022,
    returns: 8.5,
    winRate: 58,
    maxDD: -12.3,
    sharpeRatio: 0.95,
    totalTrades: 245,
    profitFactor: 1.45,
  },
  {
    year: 2023,
    returns: 15.2,
    winRate: 65,
    maxDD: -8.5,
    sharpeRatio: 1.45,
    totalTrades: 312,
    profitFactor: 1.78,
  },
  {
    year: 2024,
    returns: 22.8,
    winRate: 72,
    maxDD: -6.2,
    sharpeRatio: 1.87,
    totalTrades: 398,
    profitFactor: 2.15,
  },
];

export const monthlyReturnsTable = [
  { month: 'Jan', ytd: -1.7, '1d': 0.1, '1w': 2.9, '1m': 7.6, '3m': 2.2, '6m': 10.1, '1y': 43.5, '3y': 23.9, '5i': 22.5, 'dd': -2.8, 'maxdd': -40.3 },
  { month: 'Feb', ytd: 3.1, '1d': 0.1, '1w': 1.1, '1m': 1.4, '3m': 4.6, '6m': 16.2, '1y': 26.2, '3y': 16.0, '5i': 14.5, 'dd': -1.5, 'maxdd': -38.4 },
];
