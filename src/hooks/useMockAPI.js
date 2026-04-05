// Placeholder for a mock API data-fetching hook.
import { useState, useEffect } from 'react';
import { useAppContext } from '../context/AppContext';

export function useMockAPI() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { dispatch } = useAppContext();

  const fetchTransactions = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // In a real app, you would fetch from an API
      // const response = await fetch('http://localhost:3001/transactions');
      // const data = await response.json();
      
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const addTransaction = async (transaction) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      dispatch({ type: 'ADD_TRANSACTION', payload: transaction });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const updateTransaction = async (transaction) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      dispatch({ type: 'UPDATE_TRANSACTION', payload: transaction });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      dispatch({ type: 'DELETE_TRANSACTION', payload: id });
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  return {
    loading,
    error,
    addTransaction,
    updateTransaction,
    deleteTransaction,
    refetch: fetchTransactions,
  };
}
