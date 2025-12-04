import StatsCard from "@/components/StatsCard";
import ExpenseChart from "@/components/ExpenseChart";
import ExpenseCard from "@/components/ExpenseCard";
import BudgetTracker from "@/components/BudgetTracker";
import { DollarSign, TrendingUp, Target, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import type { Expense } from "@shared/schema";

interface AnalyticsStats {
  totalSpent: number;
  thisMonthSpent: number;
  categorySpending: Record<string, number>;
  budgetUsage: Array<{
    category: string;
    spent: number;
    limit: number;
    percentage: number;
  }>;
  expenseCount: number;
}

export default function Dashboard() {
  const { toast } = useToast();

  // Fetch expenses
  const { data: expenses = [], isLoading: expensesLoading } = useQuery<Expense[]>({
    queryKey: ['/api/expenses'],
  });

  // Fetch analytics stats
  const { data: stats } = useQuery<AnalyticsStats>({
    queryKey: ['/api/analytics/stats'],
  });

  // Delete expense mutation
  const deleteExpenseMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest('DELETE', `/api/expenses/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/expenses'] });
      queryClient.invalidateQueries({ queryKey: ['/api/analytics/stats'] });
      toast({
        title: "Success",
        description: "Expense deleted successfully!",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete expense. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleEditExpense = (id: string) => {
    console.log(`Edit expense ${id}`);
    // TODO: Implement edit functionality
  };

  const handleDeleteExpense = (id: string) => {
    deleteExpenseMutation.mutate(id);
  };

  // Format date for display
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  // Get recent expenses (first 5)
  const recentExpenses = expenses.slice(0, 5);

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold" data-testid="text-dashboard-title">Dashboard</h1>
          <p className="text-sm md:text-base text-muted-foreground">Track your expenses and manage your budget</p>
        </div>
        <Button asChild data-testid="button-add-expense" className="w-full sm:w-auto">
          <a href="/add">Add Expense</a>
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Spent"
          value={`₱${Number(stats?.totalSpent ?? 0).toFixed(2)}`}
          icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="This Month"
          value={`₱${Number(stats?.thisMonthSpent ?? 0).toFixed(2)}`}
          icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="Total Expenses"
          value={`${stats?.expenseCount || 0}`}
          icon={<Target className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="Categories"
          value={`${Object.keys(stats?.categorySpending || {}).length}`}
          icon={<Calendar className="h-4 w-4 text-muted-foreground" />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ExpenseChart type="category" title="Spending by Category" />
        <ExpenseChart type="monthly" title="Monthly Spending Trend" />
      </div>

      {/* Recent Expenses and Budget Tracker */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Recent Expenses</h2>
          <div className="space-y-3" data-testid="list-recent-expenses">
            {expensesLoading ? (
              <div className="text-center text-muted-foreground">Loading expenses...</div>
            ) : recentExpenses.length > 0 ? (
              recentExpenses.map((expense) => (
                <ExpenseCard
                  key={expense.id}
                  id={expense.id}
                  amount={Number(expense.amount)}
                  category={expense.category}
                  description={expense.description || ""}
                  date={formatDate(expense.date)}
                  onEdit={handleEditExpense}
                  onDelete={handleDeleteExpense}
                />
              ))
            ) : (
              <div className="text-center text-muted-foreground">
                No expenses yet. Add your first expense to get started!
              </div>
            )}
          </div>
        </div>
        
        <BudgetTracker />
      </div>
    </div>
  );
}