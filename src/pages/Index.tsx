import { AppProvider } from "@/context/AppContext";
import Header from "@/components/dashboard/Header";
import SummaryCards from "@/components/dashboard/SummaryCards";
import BalanceTrendChart from "@/components/dashboard/BalanceTrendChart";
import SpendingBreakdownChart from "@/components/dashboard/SpendingBreakdownChart";
import TransactionsTable from "@/components/dashboard/TransactionsTable";
import InsightsSection from "@/components/dashboard/InsightsSection";

const Index = () => (
  <AppProvider>
    <div className="min-h-screen bg-background">
      <Header />
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 space-y-4 sm:space-y-6">
        <SummaryCards />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          <BalanceTrendChart />
          <SpendingBreakdownChart />
        </div>
        <TransactionsTable />
        <InsightsSection />
      </main>
    </div>
  </AppProvider>
);

export default Index;
