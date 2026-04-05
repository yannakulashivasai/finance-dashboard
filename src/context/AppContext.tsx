import React, { createContext, useContext, useState, useMemo, useCallback, useEffect } from "react";
import { transactions as initialTransactions, type Transaction, type Role } from "@/data/mockData";

interface AppState {
  role: Role;
  setRole: (role: Role) => void;
  transactions: Transaction[];
  addTransaction: (t: Omit<Transaction, "id">) => void;
  deleteTransaction: (id: string) => void;
  filterCategory: string;
  setFilterCategory: (c: string) => void;
  filterType: string;
  setFilterType: (t: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  sortField: "date" | "amount";
  setSortField: (f: "date" | "amount") => void;
  sortDir: "asc" | "desc";
  setSortDir: (d: "asc" | "desc") => void;
  filteredTransactions: Transaction[];
  totalIncome: number;
  totalExpenses: number;
  totalBalance: number;
  darkMode: boolean;
  setDarkMode: (d: boolean) => void;
}

const AppContext = createContext<AppState | null>(null);

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used within AppProvider");
  return ctx;
};

const loadFromStorage = <T,>(key: string, fallback: T): T => {
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [role, setRole] = useState<Role>(() => loadFromStorage("findash-role", "admin"));
  const [transactions, setTransactions] = useState<Transaction[]>(() => loadFromStorage("findash-transactions", initialTransactions));
  const [filterCategory, setFilterCategory] = useState("All");
  const [filterType, setFilterType] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortField, setSortField] = useState<"date" | "amount">("date");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc");
  const [darkMode, setDarkMode] = useState(() => loadFromStorage("findash-dark", false));

  // Persist to localStorage
  useEffect(() => { localStorage.setItem("findash-transactions", JSON.stringify(transactions)); }, [transactions]);
  useEffect(() => { localStorage.setItem("findash-role", JSON.stringify(role)); }, [role]);
  useEffect(() => {
    localStorage.setItem("findash-dark", JSON.stringify(darkMode));
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  // Apply dark mode on mount
  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, []);

  const addTransaction = useCallback((t: Omit<Transaction, "id">) => {
    setTransactions(prev => [{ ...t, id: crypto.randomUUID() }, ...prev]);
  }, []);

  const deleteTransaction = useCallback((id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  }, []);

  const filteredTransactions = useMemo(() => {
    let result = [...transactions];
    if (filterCategory !== "All") result = result.filter(t => t.category === filterCategory);
    if (filterType !== "All") result = result.filter(t => t.type === filterType);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(t => t.description.toLowerCase().includes(q) || t.category.toLowerCase().includes(q));
    }
    result.sort((a, b) => {
      const mul = sortDir === "asc" ? 1 : -1;
      if (sortField === "date") return mul * (new Date(a.date).getTime() - new Date(b.date).getTime());
      return mul * (a.amount - b.amount);
    });
    return result;
  }, [transactions, filterCategory, filterType, searchQuery, sortField, sortDir]);

  const totalIncome = useMemo(() => transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0), [transactions]);
  const totalExpenses = useMemo(() => transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0), [transactions]);
  const totalBalance = totalIncome - totalExpenses;

  return (
    <AppContext.Provider value={{
      role, setRole, transactions, addTransaction, deleteTransaction,
      filterCategory, setFilterCategory, filterType, setFilterType,
      searchQuery, setSearchQuery, sortField, setSortField, sortDir, setSortDir,
      filteredTransactions, totalIncome, totalExpenses, totalBalance,
      darkMode, setDarkMode,
    }}>
      {children}
    </AppContext.Provider>
  );
};
