// Placeholder for the insights and analytics page.
import React from "react";
import Insights from "../components/Insights";
import RoleSwitcher from "../components/RoleSwitcher";
import DarkModeToggle from "../components/DarkModeToggle";
import ExportButton from "../components/ExportButton";
import BalanceTrend from "../components/Charts/BalanceTrend";
import SpendingBreakdown from "../components/Charts/SpendingBreakdown";

const InsightsPage = () => {
  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Insights & Analytics
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Deep dive into your financial patterns and get smart suggestions
          </p>
        </div>

        <div className="flex gap-3">
          <RoleSwitcher />
          <DarkModeToggle />
          <ExportButton />
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <BalanceTrend />
        <SpendingBreakdown />
      </div>

      {/* Insights Component */}
      <Insights />
    </div>
  );
};

export default InsightsPage;
