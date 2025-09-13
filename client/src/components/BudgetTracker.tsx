import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { Edit } from "lucide-react";

interface BudgetItem {
  id: string;
  category: string;
  budget: number;
  spent: number;
}

interface BudgetTrackerProps {
  budgets?: BudgetItem[];
  onEditBudget?: (id: string) => void;
}

// Mock data for demonstration - todo: remove mock functionality
const defaultBudgets: BudgetItem[] = [
  { id: "1", category: "Food & Dining", budget: 500, spent: 400 },
  { id: "2", category: "Transportation", budget: 300, spent: 200 },
  { id: "3", category: "Entertainment", budget: 200, spent: 150 },
  { id: "4", category: "Shopping", budget: 400, spent: 350 },
];

export default function BudgetTracker({ budgets = defaultBudgets, onEditBudget }: BudgetTrackerProps) {
  const getPercentage = (spent: number, budget: number) => {
    return Math.min((spent / budget) * 100, 100);
  };

  const getProgressColor = (percentage: number) => {
    if (percentage >= 90) return "bg-destructive";
    if (percentage >= 75) return "bg-yellow-500";
    return "bg-primary";
  };

  const handleEdit = (id: string) => {
    onEditBudget?.(id);
    console.log(`Edit budget ${id}`);
  };

  return (
    <Card data-testid="card-budget-tracker">
      <CardHeader>
        <CardTitle>Budget Tracker</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {budgets.map((budget) => {
          const percentage = getPercentage(budget.spent, budget.budget);
          const isOverBudget = budget.spent > budget.budget;
          
          return (
            <div key={budget.id} className="space-y-2" data-testid={`budget-item-${budget.id}`}>
              <div className="flex items-center justify-between">
                <span className="font-medium">{budget.category}</span>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    ${budget.spent} / ${budget.budget}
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
                  value={percentage} 
                  className="h-2"
                  data-testid={`progress-${budget.id}`}
                />
                <div className="flex justify-between items-center">
                  <span 
                    className={`text-xs ${isOverBudget ? 'text-destructive' : 'text-muted-foreground'}`}
                    data-testid={`text-percentage-${budget.id}`}
                  >
                    {percentage.toFixed(1)}% used
                  </span>
                  {isOverBudget && (
                    <span className="text-xs text-destructive font-medium">
                      Over budget by ${(budget.spent - budget.budget).toFixed(2)}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}