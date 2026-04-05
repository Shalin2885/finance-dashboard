import React, { useState } from "react";
import { useAppContext } from "../context/AppContext";
import {
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  TrendingUp,
  TrendingDown,
  Bell,
  Search,
  Settings,
  HelpCircle,
  X,
  ChevronDown,
} from "lucide-react";

import TransactionsOverviewChart from "../components/Charts/TransactionsOverviewChart";
import RoleSwitcher from "../components/RoleSwitcher";
import DarkModeToggle from "../components/DarkModeToggle";

const Dashboard = () => {
  const { state } = useAppContext();
  const [searchFocused, setSearchFocused] = useState(false);
  const showHeaderRoleSwitcher = true;
  const showHeaderThemeToggle = true;
  const showHeaderUtilities = false;
  const showHeaderProfile = false;

  // Calculate totals
  const totalBalance = state.transactions.reduce((balance, transaction) => {
    return transaction.type === "income"
      ? balance + transaction.amount
      : balance - transaction.amount;
  }, 0);

  const totalIncome = state.transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = state.transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const expenseBreakdown = [
    { name: "Shopping", value: 42, color: "#3B82F6" },
    { name: "Workspace", value: 20, color: "#10B981" },
    { name: "Platform", value: 25, color: "#F59E0B" },
    { name: "Entertainments", value: 13, color: "#EF4444" },
  ];

  const financialGoals = [
    { name: "Buy Car BMW", saved: 240, goal: 2430, deadline: "Dec 8, 2025" },
    {
      name: "Trip to Japan",
      saved: 5800,
      goal: 5800,
      deadline: "August 16, 2026",
    },
    {
      name: "For a new house",
      saved: 250000,
      goal: 250000,
      deadline: "May 12, 2027",
    },
    {
      name: "For a new Bike",
      saved: 1200,
      goal: 1200,
      deadline: "March 1, 2026",
    },
  ];

  const recentTransactions = [
    { name: "Apple", amount: 369.94, type: "Transfer", icon: "AP" },
    { name: "Figma", amount: 160.94, type: "Transfer", icon: "FG" },
    { name: "Dribbble", amount: 200.0, type: "Receive", icon: "DB" },
    { name: "Google", amount: 36.94, type: "Receive", icon: "GO" },
  ];

  const cards = [
    { type: "VISA", last4: "1253", balance: 5432, limit: 10000 },
    { type: "VISA", last4: "3521", balance: 3090, limit: 5000 },
  ];

  return (
    <div className="min-h-full bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-950 transition-colors duration-300">
      <div className="space-y-5 p-4 sm:p-6 xl:space-y-6 xl:p-8">
        {/* Header */}
        <div className="overflow-visible rounded-3xl border border-gray-100/50 bg-white/80 shadow-xl backdrop-blur-sm transition-colors duration-300 dark:border-gray-700/50 dark:bg-gray-800/80">
          <div className="px-5 py-6 sm:px-6 sm:py-7 xl:px-8 xl:py-8">
            <div className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
              <div className="min-w-0 flex-1">
                <div className="mb-5">
                  <h1 className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-600 bg-clip-text text-4xl font-bold text-transparent dark:from-blue-400 dark:via-blue-500 dark:to-indigo-400 lg:text-5xl">
                    Dashboard
                  </h1>
                  <p className="mt-2 text-sm font-medium text-gray-500 dark:text-gray-400 lg:text-base">
                    Manage your payments and transactions
                  </p>
                </div>

                <div className="max-w-full xl:max-w-2xl">
                  <div className="relative">
                    <div
                      className={`flex items-center gap-3 rounded-2xl border bg-gray-50 transition-all duration-300 dark:bg-gray-700/50 ${
                        searchFocused
                          ? "border-blue-400 shadow-lg shadow-blue-100 dark:shadow-blue-900/20"
                          : "border-gray-200 dark:border-gray-600"
                      }`}
                    >
                      <div className="pl-4">
                        <Search className="h-5 w-5 text-gray-400" />
                      </div>
                      <input
                        type="text"
                        placeholder="Search transactions..."
                        onFocus={() => setSearchFocused(true)}
                        onBlur={() => setSearchFocused(false)}
                        className="flex-1 bg-transparent py-3.5 pr-4 text-sm text-gray-700 outline-none placeholder:text-gray-400 dark:text-gray-300 dark:placeholder:text-gray-500"
                      />
                      {searchFocused && (
                        <button
                          type="button"
                          className="pr-4 text-gray-400 transition-colors hover:text-gray-600"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {(showHeaderRoleSwitcher ||
                showHeaderThemeToggle ||
                showHeaderUtilities ||
                showHeaderProfile) && (
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 xl:justify-end">
                  {showHeaderRoleSwitcher && <RoleSwitcher />}
                  {showHeaderThemeToggle && <DarkModeToggle />}

                  {showHeaderUtilities && (
                    <>
                      <div className="hidden h-8 w-px bg-gray-200 dark:bg-gray-600 sm:block"></div>
                      <button className="group relative flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 transition-all duration-200 hover:bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600">
                        <Bell className="h-5 w-5 text-gray-600 transition-transform group-hover:scale-110 dark:text-gray-400" />
                        <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white dark:ring-gray-800"></span>
                      </button>
                      <button className="group flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 transition-all duration-200 hover:bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600">
                        <Settings className="h-5 w-5 text-gray-600 transition-transform group-hover:scale-110 dark:text-gray-400" />
                      </button>
                      <button className="group flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 transition-all duration-200 hover:bg-gray-100 dark:bg-gray-700 dark:hover:bg-gray-600">
                        <HelpCircle className="h-5 w-5 text-gray-600 transition-transform group-hover:scale-110 dark:text-gray-400" />
                      </button>
                    </>
                  )}

                  {showHeaderProfile && (
                    <>
                      <div className="hidden h-8 w-px bg-gray-200 dark:bg-gray-600 xl:block"></div>
                      <div className="flex items-center gap-3 rounded-2xl bg-gray-50 px-3 py-2 dark:bg-gray-700/50">
                        <div className="hidden text-right sm:block">
                          <p className="text-sm font-semibold text-gray-800 dark:text-white">
                            John Doe
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            Premium Account
                          </p>
                        </div>
                        <div className="relative">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold shadow-md transition-transform group-hover:scale-105">
                            JD
                          </div>
                          <ChevronDown className="absolute -bottom-1 -right-1 h-3 w-3 rounded-full bg-white p-0.5 text-gray-400 dark:bg-gray-800" />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Total Balance
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 transition-transform group-hover:scale-110 dark:bg-blue-900/30">
                <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                  $
                </span>
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              ${totalBalance.toLocaleString()}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <div className="flex items-center gap-0.5 rounded-full bg-green-50 px-2 py-0.5 text-green-600 dark:bg-green-900/30">
                <TrendingUp className="h-3 w-3" />
                <span className="text-xs font-medium">+12.5%</span>
              </div>
              <span className="text-xs text-gray-400">vs last month</span>
            </div>
          </div>

          <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Monthly Income
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 transition-transform group-hover:scale-110 dark:bg-green-900/30">
                <TrendingUp className="h-5 w-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              ${totalIncome.toLocaleString()}
            </p>
            <p className="mt-2 text-xs font-medium text-green-600">
              +8.2% from last month
            </p>
          </div>

          <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Monthly Expenses
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 transition-transform group-hover:scale-110 dark:bg-red-900/30">
                <TrendingDown className="h-5 w-5 text-red-600 dark:text-red-400" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              ${totalExpenses.toLocaleString()}
            </p>
            <p className="mt-2 text-xs font-medium text-red-600">
              -2.3% from last month
            </p>
          </div>

          <div className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-gray-800">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Savings Rate
              </p>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-purple-50 transition-transform group-hover:scale-110 dark:bg-purple-900/30">
                <span className="font-bold text-purple-600 dark:text-purple-400">
                  %
                </span>
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-800 dark:text-white">
              {totalIncome > 0
                ? (((totalIncome - totalExpenses) / totalIncome) * 100).toFixed(
                    1,
                  )
                : 0}
              %
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
              <div
                className="h-1.5 rounded-full bg-gradient-to-r from-purple-500 to-purple-600 transition-all duration-500"
                style={{
                  width: `${Math.min(
                    totalIncome > 0
                      ? ((totalIncome - totalExpenses) / totalIncome) * 100
                      : 0,
                    100,
                  )}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Main Balance Section */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 xl:gap-6">
          {/* Total Balance Card */}
          <div className="lg:col-span-2 bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-600 rounded-2xl p-6 text-white shadow-xl hover:shadow-2xl transition-all duration-300">
            <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-sm text-blue-100">Total balance</p>
                <p className="mt-2 text-4xl font-bold">
                  ${totalBalance.toLocaleString()}
                </p>
                <div className="mt-2 flex items-center gap-1">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm">3.2%</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 sm:justify-end">
                <button className="rounded-xl bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white/30">
                  Deposit
                </button>
                <button className="rounded-xl bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white/30">
                  Transfer
                </button>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 border-t border-white/20 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-sm text-blue-100">Main balance</p>
                <p className="text-xl font-bold">$73,300</p>
                <p className="mt-1 text-xs text-blue-100">+$5,000</p>
              </div>
              <div>
                <p className="text-sm text-blue-100">Credit balance</p>
                <p className="text-xl font-bold">$3,000</p>
                <div className="mt-2 h-2 rounded-full bg-white/20">
                  <div
                    className="h-2 rounded-full bg-white"
                    style={{ width: "45%" }}
                  ></div>
                </div>
                <p className="mt-1 text-xs text-blue-100">45% spent</p>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="space-y-4">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Total Income
                  </p>
                  <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
                    ${totalIncome.toLocaleString()}
                  </p>
                  <div className="flex items-center gap-1 mt-2 text-green-600">
                    <ArrowUpRight className="w-4 h-4" />
                    <span className="text-sm">+12.5%</span>
                  </div>
                </div>
                <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-lg border border-gray-100 dark:border-gray-700">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-gray-500 dark:text-gray-400 text-sm">
                    Total Expenses
                  </p>
                  <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">
                    ${totalExpenses.toLocaleString()}
                  </p>
                  <div className="flex items-center gap-1 mt-2 text-red-600">
                    <ArrowDownRight className="w-4 h-4" />
                    <span className="text-sm">-5.1%</span>
                  </div>
                </div>
                <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-xl">
                  <TrendingDown className="w-6 h-6 text-red-600" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Transactions Overview Chart */}
        <TransactionsOverviewChart />

        {/* Financial Goals and Expenses */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 xl:gap-6">
          {/* Financial Goals */}
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                Financial goals
              </h2>
              <button className="text-blue-500 text-sm">View all</button>
            </div>

            <div className="space-y-5 xl:space-y-6">
              {financialGoals.map((goal, index) => {
                const percentage = (goal.saved / goal.goal) * 100;
                return (
                  <div
                    key={index}
                    className="border-b border-gray-100 dark:border-gray-700 pb-4 last:border-0"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-gray-800 dark:text-white">
                          {goal.name}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Deadline: {goal.deadline}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-white">
                        ${goal.saved.toLocaleString()} / $
                        {goal.goal.toLocaleString()}
                      </p>
                    </div>
                    <div className="relative">
                      <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <div
                          className="bg-blue-500 rounded-full h-2 transition-all duration-500"
                          style={{ width: `${Math.min(percentage, 100)}%` }}
                        />
                      </div>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                        {percentage.toFixed(1)}% completed
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* All Expenses */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                All Expenses
              </h2>
              <p className="text-2xl font-bold text-gray-800 dark:text-white">
                $320.90
              </p>
            </div>

            <div className="space-y-4">
              {expenseBreakdown.map((item, index) => (
                <div key={index}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600 dark:text-gray-300">
                      {item.name}
                    </span>
                    <span className="text-gray-800 dark:text-white font-semibold">
                      {item.value}%
                    </span>
                  </div>
                  <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="rounded-full h-2"
                      style={{
                        width: `${item.value}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cards and Recent Transactions */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2 xl:gap-6">
          {/* Your Cards */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                Your Cards
              </h2>
              <button className="text-blue-500 text-sm">Manage</button>
            </div>

            <div className="space-y-4">
              {cards.map((card, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-5 text-white"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-gray-400 text-sm">{card.type}</p>
                      <p className="text-2xl font-bold mt-2">${card.balance}</p>
                      <p className="text-xs text-gray-400 mt-1">
                        **** {card.last4}
                      </p>
                    </div>
                    <CreditCard className="w-8 h-8 opacity-50" />
                  </div>
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">
                        Limit: ${card.limit.toLocaleString()}
                      </span>
                      <span className="text-gray-400">Sepide Moqadasi</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600 dark:text-gray-300">
                  Daily transactions limit
                </span>
                <span className="text-sm font-semibold text-gray-800 dark:text-white">
                  $10,000 spent of $12,000
                </span>
              </div>
              <div className="bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                <div
                  className="bg-blue-500 rounded-full h-3"
                  style={{ width: "83%" }}
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                83% used
              </p>
            </div>
          </div>

          {/* Recent Transaction */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800 dark:text-white">
                Recent Transaction
              </h2>
              <button className="text-blue-500 text-sm">View all</button>
            </div>

            <div className="space-y-4">
              {recentTransactions.map((transaction, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-xl transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-gray-100 dark:bg-gray-700 rounded-xl flex items-center justify-center text-2xl">
                      {transaction.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-white">
                        {transaction.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {transaction.type}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p
                      className={`font-semibold ${
                        transaction.type === "Receive"
                          ? "text-green-600"
                          : "text-red-600"
                      }`}
                    >
                      {transaction.type === "Receive" ? "+" : "-"}$
                      {transaction.amount.toLocaleString()}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      Today
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
