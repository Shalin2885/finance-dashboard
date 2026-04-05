import React, { useState } from "react";
import {
  Menu,
  Bell,
  Search,
  Settings,
  HelpCircle,
  TrendingUp,
  TrendingDown,
  Shield,
  Eye,
  X,
} from "lucide-react";

const DashboardHeader = ({
  onMenuClick,
  stats = null,
  role = "viewer",
  onRoleChange = null,
  showActions = true,
  onSearch = null, // New prop for search callback
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const handleSearch = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (onSearch) {
      onSearch(value);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    if (onSearch) {
      onSearch("");
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Card */}
      <header className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 transition-all duration-300">
        <div className="px-6 py-4">
          {/* Top Row */}
          <div className="flex items-center justify-between">
            {/* Left Section - Always Visible */}
            <div className="flex items-center gap-4">
              <button
                onClick={onMenuClick}
                className="lg:hidden w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                aria-label="Toggle menu"
              >
                <Menu className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              </button>

              <div>
                <h1 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-blue-600 to-blue-800 dark:from-blue-400 dark:to-blue-600 bg-clip-text text-transparent">
                  Dashboard
                </h1>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                  Manage your payments and transactions
                </p>
              </div>
            </div>

            {/* Right Section - Conditionally Rendered */}
            {showActions && (
              <div className="flex items-center gap-2">
                {/* Search - Desktop */}
                <div
                  className={`hidden md:flex items-center bg-gray-50 dark:bg-gray-700 rounded-xl px-3 py-2 min-w-[200px] border transition-all duration-300 ${
                    isSearchFocused
                      ? "border-blue-400 shadow-lg shadow-blue-100 dark:shadow-blue-900/20"
                      : "border-gray-200 dark:border-gray-600"
                  }`}
                >
                  <Search className="w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={handleSearch}
                    onFocus={() => setIsSearchFocused(true)}
                    onBlur={() => setIsSearchFocused(false)}
                    placeholder="Search transactions..."
                    className="bg-transparent border-none outline-none text-sm text-gray-700 dark:text-gray-300 ml-2 flex-1"
                  />
                  {searchQuery && (
                    <button onClick={clearSearch} className="ml-2">
                      <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                    </button>
                  )}
                </div>

                {/* Role Switcher */}
                <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-0.5">
                  <button
                    onClick={() => onRoleChange && onRoleChange("viewer")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                      role === "viewer"
                        ? "bg-white dark:bg-gray-800 text-gray-800 dark:text-white shadow-sm"
                        : "text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white"
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Viewer</span>
                  </button>
                  <button
                    onClick={() => onRoleChange && onRoleChange("admin")}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
                      role === "admin"
                        ? "bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 shadow-sm"
                        : "text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                    }`}
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>Admin</span>
                  </button>
                </div>

                {/* Notification Button */}
                <button className="relative w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 flex items-center justify-center transition-all">
                  <Bell className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white dark:ring-gray-800"></span>
                </button>

                {/* Settings Button */}
                <button className="hidden sm:flex w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 items-center justify-center transition-all">
                  <Settings className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                </button>

                {/* Help Button */}
                <button className="hidden sm:flex w-9 h-9 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 items-center justify-center transition-all">
                  <HelpCircle className="w-4 h-4 text-gray-700 dark:text-gray-300" />
                </button>

                {/* User Profile */}
                <div className="flex items-center gap-3 pl-2 border-l border-gray-200 dark:border-gray-700">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-semibold text-gray-800 dark:text-white">
                      John Doe
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Premium Account
                    </p>
                  </div>
                  <button className="focus:outline-none">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white font-semibold shadow-md hover:scale-105 transition-transform">
                      JD
                    </div>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Mobile Search - Conditionally Rendered */}
          {showActions && (
            <div className="md:hidden mt-3">
              <div
                className={`flex items-center bg-gray-50 dark:bg-gray-700 rounded-xl px-3 py-2 border transition-all duration-300 ${
                  isSearchFocused
                    ? "border-blue-400 shadow-lg shadow-blue-100 dark:shadow-blue-900/20"
                    : "border-gray-200 dark:border-gray-600"
                }`}
              >
                <Search className="w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={handleSearch}
                  onFocus={() => setIsSearchFocused(true)}
                  onBlur={() => setIsSearchFocused(false)}
                  placeholder="Search transactions..."
                  className="flex-1 bg-transparent border-none outline-none text-sm text-gray-700 dark:text-gray-300 ml-2"
                />
                {searchQuery && (
                  <button onClick={clearSearch} className="ml-2">
                    <X className="w-4 h-4 text-gray-400 hover:text-gray-600" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Stats Cards */}
      {stats && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Balance */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Total Balance
              </p>
              <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <span className="text-blue-600 dark:text-blue-400 font-bold text-lg">
                  $
                </span>
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              ${stats.totalBalance?.toLocaleString() || 0}
            </p>
            <div className="flex items-center gap-1 mt-2">
              <span className="text-xs text-green-600">+12.5%</span>
              <span className="text-xs text-gray-400">vs last month</span>
            </div>
          </div>

          {/* Monthly Income */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Monthly Income
              </p>
              <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              ${stats.monthlyIncome?.toLocaleString() || 0}
            </p>
            <p className="text-xs text-green-600 mt-2">+8.2% from last month</p>
          </div>

          {/* Monthly Expenses */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Monthly Expenses
              </p>
              <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <TrendingDown className="w-4 h-4 text-red-600 dark:text-red-400" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              ${stats.monthlyExpenses?.toLocaleString() || 0}
            </p>
            <p className="text-xs text-red-600 mt-2">-2.3% from last month</p>
          </div>

          {/* Savings Rate */}
          <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Savings Rate
              </p>
              <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                <span className="text-purple-600 dark:text-purple-400 font-bold">
                  %
                </span>
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              {stats.savingsRate || 0}%
            </p>
            <div className="mt-2 bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
              <div
                className="bg-purple-500 rounded-full h-1.5 transition-all duration-500"
                style={{ width: `${Math.min(stats.savingsRate || 0, 100)}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardHeader;
