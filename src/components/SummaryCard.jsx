// Placeholder for total balance, income, and expenses cards.
import React from "react";
import { TrendingUp, TrendingDown, Wallet } from "lucide-react";

const SummaryCard = ({ title, amount, icon, trend, trendValue, color }) => {
  const icons = {
    balance: Wallet,
    income: TrendingUp,
    expense: TrendingDown,
  };

  const IconComponent = icons[icon] || Wallet;

  return (
    <div className="glass-card p-6 card-hover animate-fade-in">
      <div className="flex items-center justify-between mb-4">
        <div
          className={`p-3 rounded-xl bg-${color}-100 dark:bg-${color}-900/30`}
        >
          <IconComponent
            className={`w-6 h-6 text-${color}-600 dark:text-${color}-400`}
          />
        </div>
        {trend && (
          <div
            className={`flex items-center gap-1 text-sm ${
              trend === "up" ? "text-green-600" : "text-red-600"
            }`}
          >
            {trend === "up" ? (
              <TrendingUp className="w-4 h-4" />
            ) : (
              <TrendingDown className="w-4 h-4" />
            )}
            <span>{trendValue}%</span>
          </div>
        )}
      </div>

      <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">
        {title}
      </h3>

      <p className="text-2xl font-bold text-gray-800 dark:text-white">
        $
        {amount.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </p>
    </div>
  );
};

export default SummaryCard;
