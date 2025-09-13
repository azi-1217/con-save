import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";
import { useQuery } from "@tanstack/react-query";
import type { Expense } from "@shared/schema";

interface AnalyticsStats {
  totalSpent: number;
  thisMonthSpent: number;
  categorySpending: Record<string, number>;
  categorySpendingThisMonth: Record<string, number>;
  budgetUsage: Array<{
    category: string;
    spent: number;
    limit: number;
    percentage: number;
  }>;
  expenseCount: number;
}

interface ExpenseChartProps {
  type: "category" | "monthly";
  title: string;
}

export default function ExpenseChart({ type, title }: ExpenseChartProps) {
  // Fetch expenses for monthly chart
  const { data: expenses = [] } = useQuery<Expense[]>({
    queryKey: ['/api/expenses'],
  });

  // Fetch analytics stats for category chart
  const { data: stats } = useQuery<AnalyticsStats>({
    queryKey: ['/api/analytics/stats'],
  });

  // Process category data from stats
  const categoryData = stats?.categorySpending ? Object.entries(stats.categorySpending).map(([name, value], index) => ({
    name,
    value,
    color: `hsl(var(--chart-${(index % 5) + 1}))`
  })) : [];

  // Process monthly data from expenses
  const monthlyData = React.useMemo(() => {
    if (!expenses.length) return [];
    
    const monthlyTotals: Record<string, { amount: number; date: Date }> = {};
    
    expenses.forEach(expense => {
      const date = new Date(expense.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthName = date.toLocaleDateString('en-US', { month: 'short', year: '2-digit' });
      
      if (!monthlyTotals[monthKey]) {
        monthlyTotals[monthKey] = { amount: 0, date };
      }
      monthlyTotals[monthKey].amount += Number(expense.amount);
    });

    return Object.entries(monthlyTotals)
      .sort(([a], [b]) => a.localeCompare(b)) // Sort by YYYY-MM
      .slice(-6) // Show last 6 months
      .map(([key, data]) => ({
        month: data.date.toLocaleDateString('en-US', { month: 'short' }),
        amount: data.amount
      }));
  }, [expenses]);
  const renderCategoryChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={categoryData}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={120}
          dataKey="value"
        >
          {categoryData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={entry.color} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => [`₱${value}`, "Amount"]} />
      </PieChart>
    </ResponsiveContainer>
  );

  const renderMonthlyChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={monthlyData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip formatter={(value) => [`₱${value}`, "Amount"]} />
        <Bar dataKey="amount" fill="hsl(var(--chart-1))" />
      </BarChart>
    </ResponsiveContainer>
  );

  return (
    <Card data-testid={`chart-${type}`}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent>
        {type === "category" ? renderCategoryChart() : renderMonthlyChart()}
        {type === "category" && categoryData.length > 0 && (
          <div className="grid grid-cols-2 gap-2 mt-4">
            {categoryData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-muted-foreground">{item.name}</span>
                <span className="text-xs font-medium ml-auto">₱{Number(item.value).toFixed(2)}</span>
              </div>
            ))}
          </div>
        )}
        {type === "category" && categoryData.length === 0 && (
          <div className="text-center text-muted-foreground text-sm mt-4">
            No expense data available
          </div>
        )}
        {type === "monthly" && monthlyData.length === 0 && (
          <div className="text-center text-muted-foreground text-sm mt-4">
            No monthly data available
          </div>
        )}
      </CardContent>
    </Card>
  );
}