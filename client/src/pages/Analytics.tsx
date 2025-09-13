import ExpenseChart from "@/components/ExpenseChart";
import StatsCard from "@/components/StatsCard";
import { TrendingUp, DollarSign, Calendar, Target } from "lucide-react";

export default function Analytics() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold" data-testid="text-analytics-title">Analytics</h1>
        <p className="text-muted-foreground">Detailed insights into your spending patterns</p>
      </div>

      {/* Analytics Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Average Daily"
          value="$24.67"
          change={-3.2}
          changeLabel="from last month"
          icon={<Calendar className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="Highest Category"
          value="Food & Dining"
          icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="Monthly Average"
          value="$892.34"
          change={12.8}
          changeLabel="from last quarter"
          icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="Savings Rate"
          value="28%"
          change={2.1}
          changeLabel="from last month"
          icon={<Target className="h-4 w-4 text-muted-foreground" />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ExpenseChart type="category" title="Spending by Category" />
        <ExpenseChart type="monthly" title="6-Month Spending Trend" />
      </div>

      {/* Additional Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ExpenseChart type="monthly" title="Weekly Spending Pattern" />
        <ExpenseChart type="category" title="Budget vs Actual" />
      </div>
    </div>
  );
}