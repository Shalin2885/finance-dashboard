import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Receipt,
  BarChart3,
  Settings,
  Wallet,
  TrendingUp,
  Menu,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const Sidebar = ({ isCollapsed, onCollapsedChange }) => {
  const [isMobile, setIsMobile] = React.useState(false);
  const [isOpen, setIsOpen] = React.useState(false);

  // Check if screen is mobile
  useEffect(() => {
    const checkScreenSize = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);

      if (mobile) {
        setIsOpen(false);
      } else {
        setIsOpen(true);
      }
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const toggleSidebar = () => {
    if (isMobile) {
      setIsOpen(!isOpen);
    } else {
      onCollapsedChange(!isCollapsed);
    }
  };

  const navItems = [
    { path: "/", icon: LayoutDashboard, label: "Dashboard" },
    { path: "/transactions", icon: Receipt, label: "Transactions" },
    { path: "/insights", icon: BarChart3, label: "Insights" },
    { path: "/settings", icon: Settings, label: "Settings" },
  ];

  const sidebarWidth = isCollapsed && !isMobile ? "w-20" : "w-72";
  const buttonPosition = isCollapsed ? "left-[5rem]" : "left-[18rem]";

  return (
    <>
      {/* Mobile Menu Button */}
      {!isOpen && isMobile && (
        <button
          onClick={toggleSidebar}
          className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
      )}

      {/* Desktop Collapse Button */}
      {!isMobile && isOpen && (
        <button
          onClick={toggleSidebar}
          className={`fixed top-24 z-50 p-1.5 bg-white dark:bg-gray-800 rounded-full shadow-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-700 transition-all duration-300 ${buttonPosition}`}
          aria-label="Toggle sidebar"
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </button>
      )}

      {/* Overlay for mobile */}
      {isOpen && isMobile && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-full bg-white dark:bg-gray-800 shadow-2xl z-50 transform transition-all duration-300 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${sidebarWidth} lg:translate-x-0`}
      >
        <div className="flex flex-col h-full">
          <div
            className={`p-6 border-b border-gray-100 dark:border-gray-700 ${isCollapsed && !isMobile ? "px-4" : ""}`}
          >
            {!isCollapsed || isMobile ? (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                  <Wallet className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-bold text-gray-800 dark:text-white">
                    Finity
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    finance service
                  </p>
                </div>
              </div>
            ) : (
              <div className="flex justify-center">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Wallet className="w-5 h-5 text-white" />
                </div>
              </div>
            )}
          </div>

          <nav className="flex-1 p-4">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => {
                  if (isMobile) setIsOpen(false);
                }}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 mb-2 rounded-xl transition-all duration-200 ${
                    isActive
                      ? "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400 shadow-sm"
                      : "text-gray-600 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-gray-700/50"
                  } ${isCollapsed && !isMobile ? "justify-center" : ""}`
                }
                title={isCollapsed && !isMobile ? item.label : ""}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {(!isCollapsed || isMobile) && (
                  <span className="font-medium">{item.label}</span>
                )}
              </NavLink>
            ))}
          </nav>

          <div
            className={`p-6 border-t border-gray-100 dark:border-gray-700 ${isCollapsed && !isMobile ? "p-4" : ""}`}
          >
            {!isCollapsed || isMobile ? (
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-4 text-white">
                <TrendingUp className="w-8 h-8 mb-2 opacity-80" />
                <p className="text-sm font-medium">Premium Plan</p>
                <p className="text-xs opacity-80 mt-1">
                  Upgrade for more features
                </p>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl p-3 text-white flex justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
            )}
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
