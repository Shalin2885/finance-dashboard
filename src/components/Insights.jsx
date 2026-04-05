// Placeholder for spending insights and comparisons.

import React from "react";
import { TrendingUp, Lightbulb, AlertCircle } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import {
  getHighestSpendingCategory,
  getMonthlyComparison,
} from "../utils/chartUtils";

const Insights = () => {
  const { state } = useAppContext();

  const highestCategory = getHighestSpendingCategory(state.transactions);
  const monthlyComparison = getMonthlyComparison(state.transactions);

  const suggestions = [
    {
      icon: Lightbulb,
      title: "Savings Tip",
      description: "Try to save at least 20% of your monthly income",
      color: "yellow",
    },
    {
      icon: TrendingUp,
      title: "Investment Opportunity",
      description: "Consider investing in low-risk index funds",
      color: "green",
    },
    {
      icon: AlertCircle,
      title: "Budget Alert",
      description: "Your food expenses are 15% above average",
      color: "red",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Key Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-4">
            Highest Spending Category
          </h3>
          {highestCategory ? (
            <div>
              <p className="text-3xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                {highestCategory.name}
              </p>
              <p className="text-gray-600 dark:text-gray-400">
                ${highestCategory.value.toLocaleString()} total spent
              </p>
            </div>
          ) : (
            <p className="text-gray-500">No expense data available</p>
          )}
        </div>

        <div className="glass-card p-6">
          <h3 className="text-lg font-semibold mb-4">Monthly Comparison</h3>
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">
                This Month
              </span>
              <span className="text-2xl font-bold">
                ${monthlyComparison.current.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-gray-600 dark:text-gray-400">
                Last Month
              </span>
              <span className="text-2xl font-bold">
                ${monthlyComparison.last.toLocaleString()}
              </span>
            </div>
            <div
              className={`pt-2 border-t border-gray-200 dark:border-gray-700 ${
                monthlyComparison.percentChange < 0
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              <span className="font-semibold">
                {monthlyComparison.percentChange > 0 ? "+" : ""}
                {monthlyComparison.percentChange}%
              </span>
              <span className="text-gray-600 dark:text-gray-400 ml-2">
                vs last month
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Smart Suggestions */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-semibold mb-4">Smart Suggestions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {suggestions.map((suggestion, index) => {
            const IconComponent = suggestion.icon;
            return (
              <div
                key={index}
                className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:shadow-md transition-all cursor-pointer"
              >
                <div
                  className={`p-2 rounded-lg bg-${suggestion.color}-100 dark:bg-${suggestion.color}-900/30 inline-block mb-3`}
                >
                  <IconComponent
                    className={`w-5 h-5 text-${suggestion.color}-600 dark:text-${suggestion.color}-400`}
                  />
                </div>
                <h4 className="font-semibold mb-2">{suggestion.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {suggestion.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Insights;
