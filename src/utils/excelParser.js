import * as XLSX from 'xlsx';

export async function parsePortfolioExcel(filePath) {
  try {
    const response = await fetch(filePath);
    const arrayBuffer = await response.arrayBuffer();
    const workbook = XLSX.read(arrayBuffer, { type: 'array' });
    
    // Get all sheet names
    const sheetNames = workbook.SheetNames;
    console.log('Available sheets:', sheetNames);
    
    const data = {};
    
    // Parse each sheet
    sheetNames.forEach((sheetName) => {
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);
      data[sheetName] = jsonData;
    });
    
    return data;
  } catch (error) {
    console.error('Error parsing Excel file:', error);
    throw error;
  }
}

export function calculateMetrics(navData) {
  if (!navData || navData.length === 0) return null;
  
  // Sort by date
  const sorted = [...navData].sort((a, b) => {
    const dateA = new Date(a['NAV Date']);
    const dateB = new Date(b['NAV Date']);
    return dateA - dateB;
  });
  
  const startNav = parseFloat(sorted[0]['NAV (Rs)']);
  const endNav = parseFloat(sorted[sorted.length - 1]['NAV (Rs)']);
  const totalReturn = ((endNav - startNav) / startNav) * 100;
  
  // Calculate monthly returns
  const monthlyReturns = calculateMonthlyReturns(sorted);
  
  // Calculate drawdown
  const drawdownData = calculateDrawdown(sorted);
  
  return {
    totalReturn,
    startNav,
    endNav,
    monthlyReturns,
    drawdownData,
    allData: sorted
  };
}

export function calculateMonthlyReturns(navData) {
  const monthlyData = {};
  
  navData.forEach((row) => {
    const date = new Date(row['NAV Date']);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    
    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = {
        month: monthKey,
        startNav: parseFloat(row['NAV (Rs)']),
        endNav: parseFloat(row['NAV (Rs)']),
        dates: []
      };
    } else {
      monthlyData[monthKey].endNav = parseFloat(row['NAV (Rs)']);
    }
    monthlyData[monthKey].dates.push(date);
  });
  
  // Calculate returns for each month
  return Object.values(monthlyData).map((month) => ({
    month: month.month,
    returns: ((month.endNav - month.startNav) / month.startNav) * 100
  }));
}

export function calculateDrawdown(navData) {
  let peak = parseFloat(navData[0]['NAV (Rs)']);
  
  return navData.map((row) => {
    const currentNav = parseFloat(row['NAV (Rs)']);
    if (currentNav > peak) {
      peak = currentNav;
    }
    const drawdown = ((currentNav - peak) / peak) * 100;
    return {
      date: row['NAV Date'],
      nav: currentNav,
      drawdown: drawdown,
      peak: peak
    };
  });
}

export function generateEquityCurveData(navData) {
  const startNav = parseFloat(navData[0]['NAV (Rs)']);
  
  return navData.map((row) => {
    const currentNav = parseFloat(row['NAV (Rs)']);
    const returns = ((currentNav - startNav) / startNav) * 100;
    
    return {
      date: row['NAV Date'],
      equity: currentNav,
      returns: returns
    };
  });
}

export function generateYearlyStats(navData) {
  const yearlyData = {};
  
  navData.forEach((row) => {
    const date = new Date(row['NAV Date']);
    const year = date.getFullYear();
    const nav = parseFloat(row['NAV (Rs)']);
    
    if (!yearlyData[year]) {
      yearlyData[year] = {
        year,
        startNav: nav,
        endNav: nav,
        highNav: nav,
        lowNav: nav,
        count: 0
      };
    } else {
      yearlyData[year].endNav = nav;
      yearlyData[year].highNav = Math.max(yearlyData[year].highNav, nav);
      yearlyData[year].lowNav = Math.min(yearlyData[year].lowNav, nav);
    }
    yearlyData[year].count++;
  });
  
  return Object.values(yearlyData)
    .map((year) => ({
      year: year.year,
      returns: ((year.endNav - year.startNav) / year.startNav) * 100,
      high: year.highNav,
      low: year.lowNav,
      volatility: ((year.highNav - year.lowNav) / year.startNav) * 100
    }))
    .sort((a, b) => a.year - b.year);
}
