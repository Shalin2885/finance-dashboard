// Placeholder for chart data formatting helpers.
import { format, parseISO } from 'date-fns';

export const prepareBalanceTrendData = (transactions) => {
  const sortedTransactions = [...transactions].sort((a, b) => 
    parseISO(a.date) - parseISO(b.date)
  );
  
  let balance = 0;
  const trendData = [];
  
  sortedTransactions.forEach(transaction => {
    if (transaction.type === 'income') {
      balance += transaction.amount;
    } else {
      balance -= transaction.amount;
    }
    
    trendData.push({
      date: format(parseISO(transaction.date), 'MMM dd'),
      balance: Math.round(balance * 100) / 100,
    });
  });
  
  return trendData;
};

export const prepareSpendingBreakdownData = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense');
  const categoryTotals = {};
  
  expenses.forEach(expense => {
    if (!categoryTotals[expense.category]) {
      categoryTotals[expense.category] = 0;
    }
    categoryTotals[expense.category] += expense.amount;
  });
  
  return Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value: Math.round(value * 100) / 100,
  }));
};

export const getHighestSpendingCategory = (transactions) => {
  const breakdown = prepareSpendingBreakdownData(transactions);
  if (breakdown.length === 0) return null;
  
  return breakdown.reduce((max, current) => 
    current.value > max.value ? current : max
  );
};

export const getMonthlyComparison = (transactions) => {
  const currentDate = new Date();
  const currentMonth = format(currentDate, 'MMM yyyy');
  const lastMonth = format(new Date(currentDate.setMonth(currentDate.getMonth() - 1)), 'MMM yyyy');
  
  const currentMonthTransactions = transactions.filter(t => 
    format(parseISO(t.date), 'MMM yyyy') === currentMonth
  );
  
  const lastMonthTransactions = transactions.filter(t => 
    format(parseISO(t.date), 'MMM yyyy') === lastMonth
  );
  
  const currentExpenses = currentMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
    
  const lastExpenses = lastMonthTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const percentChange = lastExpenses === 0 ? 0 : 
    ((currentExpenses - lastExpenses) / lastExpenses) * 100;
  
  return {
    current: currentExpenses,
    last: lastExpenses,
    percentChange: Math.round(percentChange * 100) / 100,
  };
};
