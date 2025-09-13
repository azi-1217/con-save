import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import type { Budget } from "@shared/schema";

interface BudgetTrackerProps {
  onEditBudget?: (id: string) => void;
}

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

export default function BudgetTracker({ onEditBudget }: BudgetTrackerProps) {
  // Fetch budgets from backend
  const { data: budgets = [] } = useQuery<Budget[]>({
    queryKey: ['/api/budgets'],
  });

  // Fetch analytics stats for budget usage
  const { data: stats } = useQuery<AnalyticsStats>({
    queryKey: ['/api/analytics/stats'],
  });
  const handleEdit = (id: string) => {
    onEditBudget?.(id);
    console.log(`Edit budget ${id}`);
  };

  // Combine budget data with monthly spending data from analytics
  const budgetData = budgets.map(budget => {
    const spent = stats?.categorySpendingThisMonth[budget.category] || 0;
    const limit = Number(budget.monthlyLimit);
    const percentage = limit > 0 ? Math.min((spent / limit) * 100, 100) : 0;
    
    return {
      id: budget.id,
      category: budget.category,
      spent,
      limit,
      percentage,
      isOverBudget: spent > limit
    };
  });

  return (
    <Card data-testid="card-budget-tracker">
      <CardHeader>
        <CardTitle>Budget Tracker</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {budgetData.length > 0 ? budgetData.map((budget) => (
          <div key={budget.id} className="space-y-2" data-testid={`budget-item-${budget.id}`}>
            <div className="flex items-center justify-between">
              <span className="font-medium">{budget.category}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">
                  ₱{budget.spent.toFixed(2)} / ₱{budget.limit.toFixed(2)}
                </span>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => handleEdit(budget.id)}
                  data-testid={`button-edit-budget-${budget.id}`}
                >
                  <Edit className="h-3 w-3" />
                </Button>
              </div>
            </div>
            <div className="space-y-1">
              <Progress 
                value={budget.percentage} 
                className="h-2"
                data-testid={`progress-${budget.id}`}
              />
              <div className="flex justify-between items-center">
                <span 
                  className={`text-xs ${budget.isOverBudget ? 'text-destructive' : 'text-muted-foreground'}`}
                  data-testid={`text-percentage-${budget.id}`}
                >
                  {budget.percentage.toFixed(1)}% used
                </span>
                {budget.isOverBudget && (
                  <span className="text-xs text-destructive font-medium">
                    Over budget by ₱{(budget.spent - budget.limit).toFixed(2)}
                  </span>
                )}
              </div>
            </div>
          </div>
        )) : (
          <div className="text-center text-muted-foreground">
            No budgets set. Create a budget to start tracking your spending limits.
          </div>
        )}
      </CardContent>
    </Card>
  );
}