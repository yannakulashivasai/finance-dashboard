import { Search, ArrowUpDown, Plus, Trash2, Download } from "lucide-react";
import { useState } from "react";
import { useAppContext } from "@/context/AppContext";
import { categories } from "@/data/mockData";
import AddTransactionDialog from "./AddTransactionDialog";

const formatCurrency = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

const TransactionsTable = () => {
  const {
    role, filteredTransactions, filterCategory, setFilterCategory,
    filterType, setFilterType, searchQuery, setSearchQuery,
    sortField, setSortField, sortDir, setSortDir, deleteTransaction,
  } = useAppContext();
  const [showAdd, setShowAdd] = useState(false);

  const toggleSort = (field: "date" | "amount") => {
    if (sortField === field) setSortDir(sortDir === "asc" ? "desc" : "asc");
    else { setSortField(field); setSortDir("desc"); }
  };

  const exportCSV = () => {
    const headers = ["Date", "Description", "Category", "Type", "Amount"];
    const rows = filteredTransactions.map(t => [
      t.date, t.description, t.category, t.type,
      `${t.type === "income" ? "" : "-"}${t.amount}`
    ]);
    const csv = [headers, ...rows].map(r => r.map(c => `"${c}"`).join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = "transactions.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="glass-card rounded-xl p-4 sm:p-5 animate-fade-in-up stagger-4 transition-colors duration-300">
      <div className="flex flex-col xs:flex-row items-start xs:items-center justify-between gap-3 mb-4">
        <h3 className="text-sm sm:text-base font-semibold text-foreground">Transactions</h3>
        <div className="flex items-center gap-2 w-full xs:w-auto">
          <button onClick={exportCSV} className="flex-1 xs:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 bg-secondary text-secondary-foreground rounded-lg text-xs sm:text-sm font-medium hover:opacity-90 transition-all duration-200">
            <Download className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Export
          </button>
          {role === "admin" && (
            <button onClick={() => setShowAdd(true)} className="flex-1 xs:flex-none flex items-center justify-center gap-1.5 px-3 py-1.5 bg-primary text-primary-foreground rounded-lg text-xs sm:text-sm font-medium hover:opacity-90 transition-all duration-200">
              <Plus className="h-3.5 w-3.5 sm:h-4 sm:w-4" /> Add
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-2 sm:flex-row sm:gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            value={searchQuery} onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search transactions..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-colors duration-200"
          />
        </div>
        <div className="flex gap-2">
          <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)}
            className="flex-1 sm:flex-none px-3 py-2 rounded-lg border border-border bg-background text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-colors duration-200">
            {categories.map(c => <option key={c}>{c}</option>)}
          </select>
          <select value={filterType} onChange={e => setFilterType(e.target.value)}
            className="flex-1 sm:flex-none px-3 py-2 rounded-lg border border-border bg-background text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-colors duration-200">
            <option>All</option><option value="income">Income</option><option value="expense">Expense</option>
          </select>
        </div>
      </div>

      {/* Mobile card view */}
      <div className="block sm:hidden space-y-2">
        {filteredTransactions.length === 0 ? (
          <p className="text-center py-8 text-muted-foreground text-sm">No transactions found</p>
        ) : filteredTransactions.map((t, i) => (
          <div key={t.id} className={`flex items-center justify-between p-3 rounded-lg bg-secondary/30 border border-border/50 transition-all duration-200 hover:bg-secondary/50 animate-fade-in stagger-${Math.min(i + 1, 5)}`}>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{t.description}</p>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-muted-foreground">{new Date(t.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                <span className="px-1.5 py-0.5 rounded-full text-[10px] bg-secondary text-secondary-foreground">{t.category}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 ml-3">
              <div className="text-right">
                <p className={`text-sm font-semibold ${t.type === "income" ? "text-income" : "text-expense"}`}>
                  {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                </p>
                <span className={`text-[10px] font-medium ${t.type === "income" ? "text-income" : "text-expense"}`}>
                  {t.type}
                </span>
              </div>
              {role === "admin" && (
                <button onClick={() => deleteTransaction(t.id)} className="p-1.5 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors">
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop table */}
      <div className="hidden sm:block overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border text-muted-foreground">
              <th className="text-left py-3 px-2 font-medium cursor-pointer" onClick={() => toggleSort("date")}>
                <span className="flex items-center gap-1">Date <ArrowUpDown className="h-3 w-3" /></span>
              </th>
              <th className="text-left py-3 px-2 font-medium">Description</th>
              <th className="text-left py-3 px-2 font-medium hidden md:table-cell">Category</th>
              <th className="text-left py-3 px-2 font-medium">Type</th>
              <th className="text-right py-3 px-2 font-medium cursor-pointer" onClick={() => toggleSort("amount")}>
                <span className="flex items-center justify-end gap-1">Amount <ArrowUpDown className="h-3 w-3" /></span>
              </th>
              {role === "admin" && <th className="py-3 px-2 w-10"></th>}
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.length === 0 ? (
              <tr><td colSpan={6} className="text-center py-8 text-muted-foreground">No transactions found</td></tr>
            ) : filteredTransactions.map(t => (
              <tr key={t.id} className="border-b border-border/50 hover:bg-secondary/50 transition-colors duration-200">
                <td className="py-3 px-2 text-muted-foreground whitespace-nowrap">{new Date(t.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</td>
                <td className="py-3 px-2 font-medium text-foreground">{t.description}</td>
                <td className="py-3 px-2 hidden md:table-cell">
                  <span className="px-2 py-0.5 rounded-full text-xs bg-secondary text-secondary-foreground">{t.category}</span>
                </td>
                <td className="py-3 px-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${t.type === "income" ? "bg-income/10 text-income" : "bg-expense/10 text-expense"}`}>
                    {t.type}
                  </span>
                </td>
                <td className={`py-3 px-2 text-right font-semibold whitespace-nowrap ${t.type === "income" ? "text-income" : "text-expense"}`}>
                  {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                </td>
                {role === "admin" && (
                  <td className="py-3 px-2">
                    <button onClick={() => deleteTransaction(t.id)} className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showAdd && <AddTransactionDialog onClose={() => setShowAdd(false)} />}
    </div>
  );
};

export default TransactionsTable;
