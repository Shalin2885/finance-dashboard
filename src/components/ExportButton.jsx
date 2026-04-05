// Placeholder for CSV and JSON export actions.
import React from "react";
import { Download, FileText, FileJson } from "lucide-react";
import { exportToCSV, exportToJSON } from "../utils/exportUtils";
import { useAppContext } from "../context/AppContext";

const ExportButton = () => {
  const { state } = useAppContext();
  const [showOptions, setShowOptions] = React.useState(false);

  const handleExport = (format) => {
    if (format === "csv") {
      exportToCSV(state.transactions);
    } else if (format === "json") {
      exportToJSON(state.transactions);
    }
    setShowOptions(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setShowOptions(!showOptions)}
        className="flex items-center gap-2 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
      >
        <Download className="w-4 h-4" />
        <span>Export</span>
      </button>

      {showOptions && (
        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-10 animate-fade-in">
          <button
            onClick={() => handleExport("csv")}
            className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <FileText className="w-4 h-4" />
            <span>Export as CSV</span>
          </button>
          <button
            onClick={() => handleExport("json")}
            className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
          >
            <FileJson className="w-4 h-4" />
            <span>Export as JSON</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ExportButton;
