// Placeholder for settings, dark mode, export, and preferences.
import React from "react";
import { Moon, Sun, Trash2, AlertTriangle } from "lucide-react";
import { useAppContext } from "../context/AppContext";
import { useDarkMode } from "../hooks/useDarkMode";
import RoleSwitcher from "../components/RoleSwitcher";
import DarkModeToggle from "../components/DarkModeToggle";
import ExportButton from "../components/ExportButton";

const Settings = () => {
  const { state, dispatch } = useAppContext();
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  const handleResetData = () => {
    if (state.role === "viewer") {
      alert("Viewer role cannot reset data");
      return;
    }

    if (
      window.confirm(
        "Are you sure you want to reset all data? This action cannot be undone.",
      )
    ) {
      dispatch({ type: "SET_TRANSACTIONS", payload: [] });
    }
  };

  return (
    <div className="p-6 lg:p-8 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 dark:text-white">
            Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Manage your preferences and data
          </p>
        </div>

        <div className="flex gap-3">
          <RoleSwitcher />
          <DarkModeToggle />
          <ExportButton />
        </div>
      </div>

      {/* Settings Options */}
      <div className="space-y-6">
        {/* Appearance Settings */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4">Appearance</h2>

          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="flex items-center gap-3">
                {isDarkMode ? (
                  <Moon className="w-5 h-5 text-primary-600" />
                ) : (
                  <Sun className="w-5 h-5 text-primary-600" />
                )}
                <div>
                  <p className="font-medium">Dark Mode</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Switch between light and dark theme
                  </p>
                </div>
              </div>
              <button
                onClick={toggleDarkMode}
                className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
              >
                {isDarkMode ? "Disable" : "Enable"}
              </button>
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4">Data Management</h2>

          <div className="space-y-4">
            <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
              <div className="flex justify-between items-center">
                <div>
                  <p className="font-medium">Export Data</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Download all your transactions
                  </p>
                </div>
                <ExportButton />
              </div>
            </div>

            <div className="p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-600" />
                  <div>
                    <p className="font-medium text-red-600 dark:text-red-400">
                      Reset All Data
                    </p>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      Permanently delete all transactions and reset the app
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleResetData}
                  disabled={state.role === "viewer"}
                  className={`px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors ${
                    state.role === "viewer"
                      ? "opacity-50 cursor-not-allowed"
                      : ""
                  }`}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* About */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold mb-4">About</h2>

          <div className="space-y-2 text-gray-600 dark:text-gray-400">
            <p>
              <strong>FinanceHub Dashboard</strong> - Version 1.0.0
            </p>
            <p>
              A modern personal finance management application built with React
              and Tailwind CSS.
            </p>
            <p>
              Features include transaction tracking, spending insights,
              financial goals, and dark mode support.
            </p>
            <p className="text-sm mt-4">
              Â© 2024 FinanceHub. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;


