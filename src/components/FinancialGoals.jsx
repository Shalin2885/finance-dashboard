// Placeholder for goal tracking cards and progress bars.
import React from "react";
import { Target, TrendingUp } from "lucide-react";

const FinancialGoals = () => {
  const goals = [
    {
      id: 1,
      name: "Emergency Fund",
      target: 10000,
      current: 6500,
      deadline: "2024-06-30",
    },
    {
      id: 2,
      name: "Vacation Fund",
      target: 3000,
      current: 1200,
      deadline: "2024-08-15",
    },
    {
      id: 3,
      name: "Investment Portfolio",
      target: 50000,
      current: 15000,
      deadline: "2024-12-31",
    },
  ];

  const calculateProgress = (current, target) => {
    return Math.min((current / target) * 100, 100);
  };

  return (
    <div className="glass-card p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-800 dark:text-white">
          Financial Goals
        </h2>
        <Target className="w-5 h-5 text-primary-600" />
      </div>

      <div className="space-y-6">
        {goals.map((goal) => {
          const progress = calculateProgress(goal.current, goal.target);
          return (
            <div key={goal.id} className="space-y-2">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-semibold text-gray-800 dark:text-white">
                    {goal.name}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Target: ${goal.target.toLocaleString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    ${goal.current.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    of ${goal.target.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="relative pt-1">
                <div className="flex mb-2 items-center justify-between">
                  <div>
                    <span className="text-xs font-semibold inline-block text-primary-600">
                      {Math.round(progress)}%
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-green-600" />
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      Due {goal.deadline}
                    </span>
                  </div>
                </div>
                <div className="overflow-hidden h-2 text-xs flex rounded bg-gray-200 dark:bg-gray-700">
                  <div
                    style={{ width: `${progress}%` }}
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-primary-600 transition-all duration-500"
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FinancialGoals;
