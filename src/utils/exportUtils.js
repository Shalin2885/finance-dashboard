// Placeholder for CSV and JSON export helpers.
export const exportToCSV = (transactions) => {
  const headers = ['Date', 'Description', 'Category', 'Type', 'Amount'];
  const csvRows = [headers];
  
  transactions.forEach(transaction => {
    const row = [
      transaction.date,
      transaction.description,
      transaction.category,
      transaction.type,
      transaction.amount,
    ];
    csvRows.push(row.join(','));
  });
  
  const csvContent = csvRows.join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `transactions_${new Date().toISOString()}.csv`;
  link.click();
  URL.revokeObjectURL(url);
};

export const exportToJSON = (transactions) => {
  const jsonContent = JSON.stringify(transactions, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `transactions_${new Date().toISOString()}.json`;
  link.click();
  URL.revokeObjectURL(url);
};
