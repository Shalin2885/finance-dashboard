import React from "react";
import { Shield, Eye, ChevronDown } from "lucide-react";
import { useAppContext } from "../context/AppContext";

const RoleSwitcher = () => {
  const { state, dispatch } = useAppContext();
  const [isOpen, setIsOpen] = React.useState(false);

  const handleRoleChange = (role) => {
    dispatch({ type: "SET_ROLE", payload: role });
    setIsOpen(false);
  };

  const getRoleIcon = () => {
    return state.role === "admin" ? (
      <Shield className="w-4 h-4" />
    ) : (
      <Eye className="w-4 h-4" />
    );
  };

  return (
    <div className="relative z-20">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
      >
        {getRoleIcon()}
        <span className="text-sm font-medium capitalize">{state.role}</span>
        <ChevronDown className="w-4 h-4" />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-36 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 z-30 animate-fade-in">
          <button
            onClick={() => handleRoleChange("viewer")}
            className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors rounded-t-xl"
          >
            <Eye className="w-4 h-4" />
            <span>Viewer</span>
          </button>
          <button
            onClick={() => handleRoleChange("admin")}
            className="w-full flex items-center gap-2 px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors rounded-b-xl"
          >
            <Shield className="w-4 h-4" />
            <span>Admin</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default RoleSwitcher;
