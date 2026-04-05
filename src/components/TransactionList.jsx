// Placeholder for the transaction table with filters, sorting, and search.
import React, { useState, useEffect } from "react";
import { Search, Filter, ChevronDown, Trash2 } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { filterTransactions, sortTransactions } from "../utils/filterUtils";
import { useMockAPI } from "../hooks/useMockAPI";
import { categories } from "../data/mockTransactions";

const TransactionList = () => {
  const { state, dispatch } = useAppContext();
  const { deleteTransaction } = useMockAPI();
  const [localFilters, setLocalFilters] = useState(state.filters);
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    let filtered = filterTransactions(state.transactions, localFilters);
    filtered = sortTransactions(filtered, state.sortBy);
    dispatch({ type: "SET_FILTERED_TRANSACTIONS", payload: filtered });
  }, [state.transactions, localFilters, state.sortBy, dispatch]);

  const handleSearch = (e) => {
    const newFilters = { ...localFilters, search: e.target.value };
    setLocalFilters(newFilters);
    dispatch({ type: "SET_FILTERS", payload: newFilters });
  };

  const handleCategoryFilter = (category) => {
    const newFilters = { ...localFilters, category };
    setLocalFilters(newFilters);
    dispatch({ type: "SET_FILTERS", payload: newFilters });
  };

  const handleTypeFilter = (type) => {
    const newFilters = { ...localFilters, type };
    setLocalFilters(newFilters);
    dispatch({ type: "SET_FILTERS", payload: newFilters });
  };

  const handleSort = (field) => {
    const newSort = {
      field,
      order:
        state.sortBy.field === field && state.sortBy.order === "desc"
          ? "asc"
          : "desc",
    };
    dispatch({ type: "SET_SORT_BY", payload: newSort });
  };

  const handleDelete = async (id) => {
    if (state.role === "viewer") {
      alert("Viewer role cannot delete transactions");
      return;
    }
    if (window.confirm("Are you sure you want to delete this transaction?")) {
      await deleteTransaction(id);
    }
  };

  return (
    <div className="glass-card p-6 animate-slide-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          Recent Transactions
        </h2>

        <div className="flex gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:flex-initial">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search transactions..."
              value={localFilters.search}
              onChange={handleSearch}
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <Filter className="w-4 h-4" />
          </button>
        </div>
      </div>

      {showFilters && (
        <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Category</label>
              <select
                value={localFilters.category}
                onChange={(e) => handleCategoryFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Type</label>
              <select
                value={localFilters.type}
                onChange={(e) => handleTypeFilter(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800"
              >
                <option value="All">All</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="border-b border-gray-200 dark:border-gray-700">
            <tr>
              <th
                className="text-left py-3 px-4 cursor-pointer"
                onClick={() => handleSort("date")}
              >
                <div className="flex items-center gap-1">
                  Date
                  <ChevronDown className="w-4 h-4" />
                </div>
              </th>
              <th
                className="text-left py-3 px-4 cursor-pointer"
                onClick={() => handleSort("description")}
              >
                <div className="flex items-center gap-1">
                  Description
                  <ChevronDown className="w-4 h-4" />
                </div>
              </th>
              <th
                className="text-left py-3 px-4 cursor-pointer"
                onClick={() => handleSort("category")}
              >
                <div className="flex items-center gap-1">
                  Category
                  <ChevronDown className="w-4 h-4" />
                </div>
              </th>
              <th
                className="text-left py-3 px-4 cursor-pointer"
                onClick={() => handleSort("amount")}
              >
                <div className="flex items-center gap-1">
                  Amount
                  <ChevronDown className="w-4 h-4" />
                </div>
              </th>
              {state.role === "admin" && (
                <th className="text-left py-3 px-4">Actions</th>
              )}
            </tr>
          </thead>
          <tbody>
            {state.filteredTransactions.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-8 text-gray-500">
                  No transactions found
                </td>
              </tr>
            ) : (
              state.filteredTransactions.map((transaction) => (
                <tr
                  key={transaction.id}
                  className="border-b border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                >
                  <td className="py-3 px-4">{transaction.date}</td>
                  <td className="py-3 px-4 font-medium">
                    {transaction.description}
                  </td>
                  <td className="py-3 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs ${
                        transaction.type === "income"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                      }`}
                    >
                      {transaction.category}
                    </span>
                  </td>
                  <td
                    className={`py-3 px-4 font-semibold ${
                      transaction.type === "income"
                        ? "text-green-600 dark:text-green-400"
                        : "text-red-600 dark:text-red-400"
                    }`}
                  >
                    {transaction.type === "income" ? "+" : "-"}$
                    {transaction.amount.toLocaleString()}
                  </td>
                  {state.role === "admin" && (
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleDelete(transaction.id)}
                          className="p-1 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionList;

