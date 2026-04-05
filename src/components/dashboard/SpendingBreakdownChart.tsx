import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { spendingByCategory } from "@/data/mockData";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAppContext } from "@/context/AppContext";

const SpendingBreakdownChart = () => {
  const isMobile = useIsMobile();
  const { darkMode } = useAppContext();

  return (
    <div className="glass-card rounded-xl p-4 sm:p-5 animate-fade-in-up stagger-3 transition-colors duration-300">
      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-3 sm:mb-4">Spending Breakdown</h3>
      <div className="h-48 sm:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={spendingByCategory}
              cx="50%"
              cy="50%"
              innerRadius={isMobile ? 40 : 55}
              outerRadius={isMobile ? 65 : 85}
              dataKey="value"
              paddingAngle={3}
              animationBegin={200}
              animationDuration={800}
            >
              {spendingByCategory.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(v: number) => `$${v.toFixed(2)}`}
              contentStyle={{
                backgroundColor: darkMode ? "hsl(222, 47%, 12%)" : "hsl(0, 0%, 100%)",
                border: `1px solid ${darkMode ? "hsl(222, 30%, 22%)" : "hsl(220, 13%, 91%)"}`,
                borderRadius: "8px",
                color: darkMode ? "hsl(210, 40%, 98%)" : "hsl(222, 47%, 11%)",
              }}
            />
            <Legend
              iconSize={isMobile ? 8 : 10}
              wrapperStyle={{ fontSize: isMobile ? 10 : 12, color: darkMode ? "hsl(215, 20%, 55%)" : undefined }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default SpendingBreakdownChart;
