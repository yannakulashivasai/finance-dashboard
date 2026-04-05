import { DollarSign, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const cards = [
  { key: "balance" as const, label: "Total Balance", icon: Wallet, color: "text-primary" },
  { key: "income" as const, label: "Total Income", icon: TrendingUp, color: "text-income" },
  { key: "expenses" as const, label: "Total Expenses", icon: TrendingDown, color: "text-expense" },
];

const SummaryCards = () => {
  const { totalBalance, totalIncome, totalExpenses } = useAppContext();
  const values = { balance: totalBalance, income: totalIncome, expenses: totalExpenses };

  return (
    <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
      {cards.map(({ key, label, icon: Icon, color }, i) => (
        <div key={key} className={`glass-card rounded-xl p-4 sm:p-5 transition-all duration-300 hover:shadow-md hover:-translate-y-0.5 animate-fade-in-up stagger-${i + 1} first:xs:col-span-2 first:sm:col-span-1`}>
          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <span className="text-xs sm:text-sm font-medium text-muted-foreground">{label}</span>
            <div className={`p-1.5 sm:p-2 rounded-lg bg-secondary ${color}`}>
              <Icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
          </div>
          <p className={`text-xl sm:text-2xl font-bold ${color}`}>{formatCurrency(values[key])}</p>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
