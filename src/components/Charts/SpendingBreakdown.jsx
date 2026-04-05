// Placeholder for the spending breakdown pie chart.
import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { useAppContext } from "../../context/AppContext";
import { prepareSpendingBreakdownData } from "../../utils/chartUtils";

const COLORS = [
  "#3b82f6",
  "#ef4444",
  "#10b981",
  "#f59e0b",
  "#8b5cf6",
  "#ec489a",
  "#06b6d4",
  "#6b7280",
];

const SpendingBreakdown = () => {
  const { state } = useAppContext();
  const data = prepareSpendingBreakdownData(state.transactions);

  return (
    <div className="glass-card p-6">
      <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-4">
        Spending Breakdown
      </h2>

      {data.length === 0 ? (
        <div className="h-64 flex items-center justify-center text-gray-500">
          No expense data available
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) =>
                `${name} ${(percent * 100).toFixed(0)}%`
              }
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [`$${value.toLocaleString()}`, "Amount"]}
              contentStyle={{
                backgroundColor: "rgba(255, 255, 255, 0.9)",
                border: "none",
                borderRadius: "8px",
                boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
              }}
            />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  );
};

export default SpendingBreakdown;
