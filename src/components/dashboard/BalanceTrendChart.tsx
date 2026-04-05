import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { balanceTrend } from "@/data/mockData";
import { useIsMobile } from "@/hooks/use-mobile";
import { useAppContext } from "@/context/AppContext";

const BalanceTrendChart = () => {
  const isMobile = useIsMobile();
  const { darkMode } = useAppContext();

  const gridColor = darkMode ? "hsl(222, 30%, 22%)" : "hsl(220, 13%, 91%)";
  const axisColor = darkMode ? "hsl(215, 20%, 55%)" : "hsl(220, 9%, 46%)";

  return (
    <div className="glass-card rounded-xl p-4 sm:p-5 animate-fade-in-up stagger-2 transition-colors duration-300">
      <h3 className="text-sm sm:text-base font-semibold text-foreground mb-3 sm:mb-4">Balance Trend</h3>
      <div className="h-48 sm:h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={balanceTrend} margin={isMobile ? { left: -15, right: 5 } : undefined}>
            <defs>
              <linearGradient id="balanceGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="hsl(230, 65%, 52%)" stopOpacity={0.3} />
                <stop offset="95%" stopColor="hsl(230, 65%, 52%)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="month" tick={{ fontSize: isMobile ? 10 : 12 }} stroke={axisColor} interval={isMobile ? 1 : 0} />
            <YAxis tick={{ fontSize: isMobile ? 10 : 12 }} stroke={axisColor} tickFormatter={v => `$${(v / 1000).toFixed(0)}k`} width={isMobile ? 40 : 60} />
            <Tooltip
              formatter={(v: number) => [`$${v.toLocaleString()}`, "Balance"]}
              contentStyle={{
                backgroundColor: darkMode ? "hsl(222, 47%, 12%)" : "hsl(0, 0%, 100%)",
                border: `1px solid ${gridColor}`,
                borderRadius: "8px",
                color: darkMode ? "hsl(210, 40%, 98%)" : "hsl(222, 47%, 11%)",
              }}
            />
            <Area type="monotone" dataKey="balance" stroke="hsl(230, 65%, 52%)" fill="url(#balanceGrad)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default BalanceTrendChart;
