import { useState } from "react";
import StatsCard from "@/components/StatsCard";
import ExpenseChart from "@/components/ExpenseChart";
import ExpenseCard from "@/components/ExpenseCard";
import BudgetTracker from "@/components/BudgetTracker";
import { DollarSign, TrendingUp, Target, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";

// Mock data for demonstration - todo: remove mock functionality
const recentExpenses = [
  {
    id: "1",
    amount: 12.50,
    category: "Food & Dining",
    description: "Lunch at local cafe",
    date: "Dec 13, 2024"
  },
  {
    id: "2", 
    amount: 45.00,
    category: "Transportation",
    description: "Gas for car",
    date: "Dec 12, 2024"
  },
  {
    id: "3",
    amount: 89.99,
    category: "Shopping", 
    description: "New running shoes",
    date: "Dec 11, 2024"
  }
];

export default function Dashboard() {
  const [expenses, setExpenses] = useState(recentExpenses);

  const handleEditExpense = (id: string) => {
    console.log(`Edit expense ${id}`);
  };

  const handleDeleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(expense => expense.id !== id));
    console.log(`Deleted expense ${id}`);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-dashboard-title">Dashboard</h1>
          <p className="text-muted-foreground">Track your expenses and manage your budget</p>
        </div>
        <Button data-testid="button-add-expense" onClick={() => console.log("Add expense clicked")}>
          Add Expense
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard
          title="Total Spent"
          value="$1,234.56"
          change={15.2}
          changeLabel="from last month"
          icon={<DollarSign className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="This Month"
          value="$456.78"
          change={-8.1}
          changeLabel="from last month"
          icon={<TrendingUp className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="Budget Used"
          value="72%"
          change={5.4}
          changeLabel="from last month"
          icon={<Target className="h-4 w-4 text-muted-foreground" />}
        />
        <StatsCard
          title="This Week"
          value="$89.45"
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
            {expenses.map((expense) => (
              <ExpenseCard
                key={expense.id}
                {...expense}
                onEdit={handleEditExpense}
                onDelete={handleDeleteExpense}
              />
            ))}
          </div>
        </div>
        
        <BudgetTracker />
      </div>
    </div>
  );
}