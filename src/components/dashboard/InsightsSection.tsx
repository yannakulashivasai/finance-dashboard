import { Lightbulb, TrendingUp, BarChart3 } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { spendingByCategory } from "@/data/mockData";

const InsightsSection = () => {
  const { totalIncome, totalExpenses } = useAppContext();
  const highest = [...spendingByCategory].sort((a, b) => b.value - a.value)[0];
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpenses) / totalIncome * 100).toFixed(1) : "0";

  const insights = [
    { icon: BarChart3, title: "Highest Spending", desc: `${highest.name} is your top expense at $${highest.value.toFixed(2)}`, color: "text-primary" },
    { icon: TrendingUp, title: "Savings Rate", desc: `You're saving ${savingsRate}% of your income this period`, color: "text-income" },
    { icon: Lightbulb, title: "Tip", desc: "Food expenses can be reduced by meal planning — you spent $163 this month", color: "text-warning" },
  ];

  return (
    <div className="glass-card rounded-xl p-4 sm:p-5 animate-fade-in-up stagger-5 transition-colors duration-300">
      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-3 sm:mb-4">Insights</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {insights.map((item, i) => (
          <div key={i} className={`flex items-start gap-3 p-3 rounded-lg bg-secondary/50 transition-all duration-300 hover:bg-secondary/80 animate-fade-in-up stagger-${i + 1}`}>
            <div className={`p-1.5 sm:p-2 rounded-lg bg-card shrink-0 ${item.color}`}>
              <item.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-medium text-foreground">{item.title}</p>
              <p className="text-[11px] sm:text-xs text-muted-foreground mt-0.5 leading-relaxed">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default InsightsSection;
