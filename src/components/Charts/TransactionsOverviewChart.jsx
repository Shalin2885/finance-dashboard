import React, { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Area,
  ComposedChart,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Eye,
  EyeOff,
  Calendar,
  DollarSign,
} from "lucide-react";

const TransactionsOverviewChart = () => {
  const [activeDatasets, setActiveDatasets] = useState({
    earning: true,
    spending: true,
  });
  const [chartType, setChartType] = useState("line"); // 'line' or 'area'

  const data = [
    { month: "Jan", earning: 4200, spending: 3800 },
    { month: "Feb", earning: 4500, spending: 3900 },
    { month: "Mar", earning: 4800, spending: 4100 },
    { month: "Apr", earning: 5200, spending: 4400 },
    { month: "May", earning: 5600, spending: 4700 },
    { month: "Jun", earning: 5900, spending: 5100 },
    { month: "Jul", earning: 6300, spending: 5500 },
    { month: "Aug", earning: 6700, spending: 5700 },
  ];

  const toggleDataset = (dataset) => {
    setActiveDatasets((prev) => ({
      ...prev,
      [dataset]: !prev[dataset],
    }));
  };

  const totalEarning = data.reduce((sum, item) => sum + item.earning, 0);
  const totalSpending = data.reduce((sum, item) => sum + item.spending, 0);
  const profit = totalEarning - totalSpending;
  const profitMargin = ((profit / totalEarning) * 100).toFixed(1);

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white dark:bg-gray-800 p-4 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 animate-fade-in">
          <p className="text-sm font-semibold text-gray-800 dark:text-white mb-3 flex items-center gap-2">
            <Calendar className="w-3 h-3" />
            {label}
          </p>
          {payload.map((entry, index) => (
            <div
              key={index}
              className="flex items-center justify-between gap-4 mb-2"
            >
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  {entry.name}:
                </span>
              </div>
              <span
                className="text-sm font-semibold"
                style={{ color: entry.color }}
              >
                ${entry.value.toLocaleString()}
              </span>
            </div>
          ))}
          <div className="mt-3 pt-2 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-500">Difference:</span>
              <span
                className={`text-xs font-semibold ${payload[0]?.value - payload[1]?.value > 0 ? "text-green-600" : "text-red-600"}`}
              >
                $
                {Math.abs(
                  payload[0]?.value - payload[1]?.value,
                ).toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 p-6 transition-all duration-300 hover:shadow-2xl">
      {/* Header */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <DollarSign className="w-6 h-6 text-purple-500" />
            Transactions Overview
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            Monthly earnings vs spending comparison
          </p>
        </div>

        {/* Summary Cards */}
        <div className="flex gap-3">
          <div className="bg-purple-50 dark:bg-purple-900/20 rounded-xl px-4 py-2">
            <p className="text-xs text-purple-600 dark:text-purple-400">
              Net Profit
            </p>
            <p className="text-lg font-bold text-purple-700 dark:text-purple-300">
              ${profit.toLocaleString()}
            </p>
            <p className="text-xs text-green-600">{profitMargin}% margin</p>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setChartType("line")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                chartType === "line"
                  ? "bg-gray-900 text-white dark:bg-gray-700"
                  : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
              }`}
            >
              Line
            </button>
            <button
              onClick={() => setChartType("area")}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                chartType === "area"
                  ? "bg-gray-900 text-white dark:bg-gray-700"
                  : "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
              }`}
            >
              Area
            </button>
          </div>
        </div>
      </div>

      {/* Toggle Buttons */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={() => toggleDataset("earning")}
          className={`group relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-200 overflow-hidden ${
            activeDatasets.earning
              ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-md hover:shadow-lg"
              : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Earning</span>
          {activeDatasets.earning ? (
            <Eye className="w-3 h-3" />
          ) : (
            <EyeOff className="w-3 h-3" />
          )}
        </button>

        <button
          onClick={() => toggleDataset("spending")}
          className={`group relative flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all duration-200 overflow-hidden ${
            activeDatasets.spending
              ? "bg-gradient-to-r from-cyan-500 to-cyan-600 text-white shadow-md hover:shadow-lg"
              : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
          }`}
        >
          <TrendingDown className="w-4 h-4" />
          <span>Spending</span>
          {activeDatasets.spending ? (
            <Eye className="w-3 h-3" />
          ) : (
            <EyeOff className="w-3 h-3" />
          )}
        </button>
      </div>

      {/* Chart */}
      <div className="h-[420px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {chartType === "line" ? (
            <LineChart
              data={data}
              margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#E5E7EB"
                className="dark:stroke-gray-700"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                stroke="#9CA3AF"
                tick={{ fill: "#6B7280", fontSize: 12 }}
                axisLine={{ stroke: "#E5E7EB" }}
                tickLine={false}
              />
              <YAxis
                stroke="#9CA3AF"
                tick={{ fill: "#6B7280", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ paddingTop: "20px" }} iconType="circle" />

              {activeDatasets.earning && (
                <Line
                  type="monotone"
                  dataKey="earning"
                  name="Earning"
                  stroke="#8B5CF6"
                  strokeWidth={3}
                  dot={{
                    r: 5,
                    fill: "#8B5CF6",
                    stroke: "#fff",
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 8,
                    fill: "#8B5CF6",
                    stroke: "#fff",
                    strokeWidth: 2,
                  }}
                  animationDuration={1500}
                  animationEasing="ease-in-out"
                />
              )}

              {activeDatasets.spending && (
                <Line
                  type="monotone"
                  dataKey="spending"
                  name="Spending"
                  stroke="#06B6D4"
                  strokeWidth={3}
                  dot={{
                    r: 5,
                    fill: "#06B6D4",
                    stroke: "#fff",
                    strokeWidth: 2,
                  }}
                  activeDot={{
                    r: 8,
                    fill: "#06B6D4",
                    stroke: "#fff",
                    strokeWidth: 2,
                  }}
                  animationDuration={1500}
                  animationEasing="ease-in-out"
                />
              )}
            </LineChart>
          ) : (
            <ComposedChart
              data={data}
              margin={{ top: 20, right: 30, left: 20, bottom: 10 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#E5E7EB"
                className="dark:stroke-gray-700"
                vertical={false}
              />
              <XAxis
                dataKey="month"
                stroke="#9CA3AF"
                tick={{ fill: "#6B7280", fontSize: 12 }}
                axisLine={{ stroke: "#E5E7EB" }}
                tickLine={false}
              />
              <YAxis
                stroke="#9CA3AF"
                tick={{ fill: "#6B7280", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => `$${value / 1000}k`}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ paddingTop: "20px" }} />

              {activeDatasets.earning && (
                <Area
                  type="monotone"
                  dataKey="earning"
                  name="Earning"
                  stroke="#8B5CF6"
                  fill="#8B5CF6"
                  fillOpacity={0.2}
                  strokeWidth={3}
                  animationDuration={1500}
                />
              )}

              {activeDatasets.spending && (
                <Area
                  type="monotone"
                  dataKey="spending"
                  name="Spending"
                  stroke="#06B6D4"
                  fill="#06B6D4"
                  fillOpacity={0.2}
                  strokeWidth={3}
                  animationDuration={1500}
                />
              )}
            </ComposedChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-gray-100 dark:border-gray-700">
        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Peak Earning
          </p>
          <p className="text-lg font-bold text-purple-600">
            ${Math.max(...data.map((d) => d.earning)).toLocaleString()}
          </p>
          <p className="text-xs text-gray-400">
            in{" "}
            {
              data.find(
                (d) => d.earning === Math.max(...data.map((d) => d.earning)),
              )?.month
            }
          </p>
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Peak Spending
          </p>
          <p className="text-lg font-bold text-cyan-600">
            ${Math.max(...data.map((d) => d.spending)).toLocaleString()}
          </p>
          <p className="text-xs text-gray-400">
            in{" "}
            {
              data.find(
                (d) => d.spending === Math.max(...data.map((d) => d.spending)),
              )?.month
            }
          </p>
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Average Growth
          </p>
          <p className="text-lg font-bold text-green-600">+8.2%</p>
          <p className="text-xs text-gray-400">month over month</p>
        </div>

        <div className="text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Savings Rate
          </p>
          <p className="text-lg font-bold text-blue-600">
            {(((totalEarning - totalSpending) / totalEarning) * 100).toFixed(1)}
            %
          </p>
          <p className="text-xs text-gray-400">of total income</p>
        </div>
      </div>
    </div>
  );
};

export default TransactionsOverviewChart;
