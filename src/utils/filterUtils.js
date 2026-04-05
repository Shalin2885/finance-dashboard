// Placeholder for filtering and grouping utilities.
import { format, parseISO, isWithinInterval } from 'date-fns';

export const filterTransactions = (transactions, filters) => {
  let filtered = [...transactions];

  // Search filter
  if (filters.search) {
    const searchLower = filters.search.toLowerCase();
    filtered = filtered.filter(t => 
      t.description.toLowerCase().includes(searchLower) ||
      t.category.toLowerCase().includes(searchLower)
    );
  }

  // Category filter
  if (filters.category && filters.category !== 'All') {
    filtered = filtered.filter(t => t.category === filters.category);
  }

  // Type filter
  if (filters.type && filters.type !== 'All') {
    filtered = filtered.filter(t => t.type === filters.type);
  }

  // Date range filter
  if (filters.startDate && filters.endDate) {
    filtered = filtered.filter(t => {
      const transactionDate = parseISO(t.date);
      return isWithinInterval(transactionDate, {
        start: parseISO(filters.startDate),
        end: parseISO(filters.endDate),
      });
    });
  }

  return filtered;
};

export const sortTransactions = (transactions, sortBy) => {
  const sorted = [...transactions];
  
  sorted.sort((a, b) => {
    let aVal = a[sortBy.field];
    let bVal = b[sortBy.field];
    
    if (sortBy.field === 'date') {
      aVal = parseISO(aVal);
      bVal = parseISO(bVal);
    }
    
    if (sortBy.order === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });
  
  return sorted;
};

export const groupTransactionsByMonth = (transactions) => {
  const grouped = {};
  
  transactions.forEach(transaction => {
    const month = format(parseISO(transaction.date), 'MMM yyyy');
    if (!grouped[month]) {
      grouped[month] = [];
    }
    grouped[month].push(transaction);
  });
  
  return grouped;
};

export const calculateMonthlyTotals = (transactions) => {
  const monthlyTotals = {};
  
  transactions.forEach(transaction => {
    const month = format(parseISO(transaction.date), 'MMM yyyy');
    if (!monthlyTotals[month]) {
      monthlyTotals[month] = { income: 0, expense: 0 };
    }
    
    if (transaction.type === 'income') {
      monthlyTotals[month].income += transaction.amount;
    } else {
      monthlyTotals[month].expense += transaction.amount;
    }
  });
  
  return monthlyTotals;
};
