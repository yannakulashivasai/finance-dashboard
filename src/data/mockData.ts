export type Role = "admin" | "viewer";

export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  category: string;
  type: TransactionType;
}

export const transactions: Transaction[] = [
  { id: "1", date: "2026-04-01", description: "Salary Deposit", amount: 5200, category: "Salary", type: "income" },
  { id: "2", date: "2026-04-01", description: "Rent Payment", amount: 1500, category: "Housing", type: "expense" },
  { id: "3", date: "2026-03-30", description: "Grocery Store", amount: 85.50, category: "Food", type: "expense" },
  { id: "4", date: "2026-03-29", description: "Freelance Payment", amount: 1200, category: "Freelance", type: "income" },
  { id: "5", date: "2026-03-28", description: "Electric Bill", amount: 120, category: "Utilities", type: "expense" },
  { id: "6", date: "2026-03-27", description: "Restaurant Dinner", amount: 65, category: "Food", type: "expense" },
  { id: "7", date: "2026-03-26", description: "Gas Station", amount: 45, category: "Transport", type: "expense" },
  { id: "8", date: "2026-03-25", description: "Online Course", amount: 29.99, category: "Education", type: "expense" },
  { id: "9", date: "2026-03-24", description: "Stock Dividends", amount: 340, category: "Investment", type: "income" },
  { id: "10", date: "2026-03-23", description: "Internet Bill", amount: 60, category: "Utilities", type: "expense" },
  { id: "11", date: "2026-03-22", description: "Gym Membership", amount: 50, category: "Health", type: "expense" },
  { id: "12", date: "2026-03-21", description: "Coffee Shop", amount: 12.50, category: "Food", type: "expense" },
  { id: "13", date: "2026-03-20", description: "Bonus", amount: 800, category: "Salary", type: "income" },
  { id: "14", date: "2026-03-19", description: "Streaming Service", amount: 15.99, category: "Entertainment", type: "expense" },
  { id: "15", date: "2026-03-18", description: "Clothing Store", amount: 120, category: "Shopping", type: "expense" },
  { id: "16", date: "2026-03-17", description: "Uber Ride", amount: 22, category: "Transport", type: "expense" },
  { id: "17", date: "2026-03-16", description: "Side Project Income", amount: 450, category: "Freelance", type: "income" },
  { id: "18", date: "2026-03-15", description: "Phone Bill", amount: 45, category: "Utilities", type: "expense" },
  { id: "19", date: "2026-03-14", description: "Movie Tickets", amount: 30, category: "Entertainment", type: "expense" },
  { id: "20", date: "2026-03-13", description: "Pharmacy", amount: 35, category: "Health", type: "expense" },
];

export const balanceTrend = [
  { month: "Oct", balance: 12400 },
  { month: "Nov", balance: 13800 },
  { month: "Dec", balance: 12100 },
  { month: "Jan", balance: 14500 },
  { month: "Feb", balance: 15200 },
  { month: "Mar", balance: 16800 },
];

export const spendingByCategory = [
  { name: "Housing", value: 1500, color: "hsl(230, 65%, 52%)" },
  { name: "Food", value: 163, color: "hsl(142, 71%, 45%)" },
  { name: "Utilities", value: 225, color: "hsl(38, 92%, 50%)" },
  { name: "Transport", value: 67, color: "hsl(280, 65%, 60%)" },
  { name: "Entertainment", value: 45.99, color: "hsl(190, 80%, 45%)" },
  { name: "Shopping", value: 120, color: "hsl(340, 65%, 50%)" },
  { name: "Health", value: 85, color: "hsl(160, 60%, 45%)" },
  { name: "Education", value: 29.99, color: "hsl(50, 80%, 50%)" },
];

export const categories = ["All", "Salary", "Freelance", "Investment", "Housing", "Food", "Utilities", "Transport", "Entertainment", "Shopping", "Health", "Education"];
