import ExpenseChart from "@/components/ExpenseChart";
import StatsCard from "@/components/StatsCard";
import { TrendingUp, Calendar, Target, Wallet } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Expense } from "@shared/schema";

interface AnalyticsStats {
  totalSpent: number;
  thisMonthSpent: number;
  categorySpending: Record<string, number>;
  expenseCount: number;
}

export default function Analytics() {
  // Fetch expenses for calculations
  const { data: expenses = [] } = useQuery<Expense[]>({
    queryKey: ['/api/expenses'],
  });

  // Fetch analytics stats
  const { data: stats } = useQuery<AnalyticsStats>({
    queryKey: ['/api/analytics/stats'],
  });

  // Calculate average daily spending (based on current month)
  const now = new Date();
  const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
  const currentDay = now.getDate();
  const averageDaily = currentDay > 0 ? (stats?.thisMonthSpent || 0) / currentDay : 0;

  // Find highest spending category
  const categorySpending = stats?.categorySpending || {};
  const highestCategory = Object.entries(categorySpending).reduce(
    (max, [category, amount]) => (amount > max.amount ? { category, amount } : max),
    { category: "None", amount: 0 }
  );

  // Calculate monthly average (total spent / number of months with expenses)
  const monthsWithExpenses = new Set(
    expenses.map(exp => {
      const date = new Date(exp.date);
      return `${date.getFullYear()}-${date.getMonth()}`;
    })
  ).size;
  const monthlyAverage = monthsWithExpenses > 0 ? (stats?.totalSpent || 0) / monthsWithExpenses : 0;

  // Calculate savings rate (placeholder - would need income data for real calculation)
  const savingsRate = stats?.thisMonthSpent ? Math.max(0, Math.round((1 - (stats.thisMonthSpent / 50000)) * 100)) : 0;

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold" data-testid="text-analytics-title">Analytics</h1>
        <p className="text-sm md:text-base text-muted-foreground">Detailed insights into your spending patterns</p>
      </div>

      {/* Analytics Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Average Daily"
          value={`₱${averageDaily.toFixed(2)}`}
          changeLabel="this month"
          icon={<Calendar className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="Highest Category"
          value={highestCategory.category}
          icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="Monthly Average"
          value={`₱${monthlyAverage.toFixed(2)}`}
          changeLabel="per month"
          icon={<Wallet className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="Savings Rate"
          value={`${savingsRate}%`}
          changeLabel="estimated"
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
