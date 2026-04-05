// Placeholder for app-wide state: transactions, filters, role, and theme.
import React, { createContext, useReducer, useContext, useEffect } from "react";
import { mockTransactions } from "../data/mockTransactions";

// Initial state
const initialState = {
  transactions: [],
  filteredTransactions: [],
  role: "admin", // 'admin' or 'viewer'
  theme: "light",
  filters: {
    search: "",
    category: "",
    type: "",
    startDate: "",
    endDate: "",
  },
  sortBy: { field: "date", order: "desc" },
};

// Reducer
function appReducer(state, action) {
  switch (action.type) {
    case "SET_TRANSACTIONS":
      return { ...state, transactions: action.payload };

    case "SET_FILTERED_TRANSACTIONS":
      return { ...state, filteredTransactions: action.payload };

    case "SET_ROLE":
      return { ...state, role: action.payload };

    case "SET_THEME":
      return { ...state, theme: action.payload };

    case "SET_FILTERS":
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case "SET_SORT_BY":
      return { ...state, sortBy: action.payload };

    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      };

    case "UPDATE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((t) =>
          t.id === action.payload.id ? action.payload : t,
        ),
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((t) => t.id !== action.payload),
      };

    default:
      return state;
  }
}

// Context
const AppContext = createContext();

// Provider
export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load initial data
  useEffect(() => {
    // Load from localStorage
    const savedTransactions = localStorage.getItem("transactions");
    const savedRole = localStorage.getItem("role");
    const savedTheme = localStorage.getItem("theme");

    if (savedTransactions) {
      dispatch({
        type: "SET_TRANSACTIONS",
        payload: JSON.parse(savedTransactions),
      });
    } else {
      dispatch({ type: "SET_TRANSACTIONS", payload: mockTransactions });
    }

    if (savedRole) {
      dispatch({ type: "SET_ROLE", payload: savedRole });
    }

    if (savedTheme) {
      dispatch({ type: "SET_THEME", payload: savedTheme });
      if (savedTheme === "dark") {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }
    }
  }, []);

  // Save to localStorage when data changes
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(state.transactions));
    localStorage.setItem("role", state.role);
    localStorage.setItem("theme", state.theme);
  }, [state.transactions, state.role, state.theme]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
}
