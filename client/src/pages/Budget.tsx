import { useState } from "react";
import BudgetTracker from "@/components/BudgetTracker";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus } from "lucide-react";

const categories = [
  "Food & Dining",
  "Transportation", 
  "Shopping",
  "Entertainment",
  "Bills & Utilities",
  "Healthcare",
  "Travel",
  "Other"
];

export default function Budget() {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newBudget, setNewBudget] = useState({ category: "", amount: "" });

  const handleAddBudget = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("New budget added:", newBudget);
    setNewBudget({ category: "", amount: "" });
    setShowAddForm(false);
    // todo: remove mock functionality - integrate with real backend
  };

  const handleEditBudget = (id: string) => {
    console.log(`Edit budget ${id}`);
    // todo: remove mock functionality - integrate with real backend
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold" data-testid="text-budget-title">Budget Management</h1>
          <p className="text-muted-foreground">Set and track your spending limits</p>
        </div>
        <Button 
          onClick={() => setShowAddForm(!showAddForm)}
          data-testid="button-add-budget"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Budget
        </Button>
      </div>

      {/* Add Budget Form */}
      {showAddForm && (
        <Card data-testid="card-add-budget-form">
          <CardHeader>
            <CardTitle>Add New Budget</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleAddBudget} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="budget-category">Category</Label>
                  <Select 
                    value={newBudget.category} 
                    onValueChange={(value) => setNewBudget(prev => ({ ...prev, category: value }))}
                    required
                  >
                    <SelectTrigger data-testid="select-budget-category">
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="budget-amount">Monthly Budget</Label>
                  <Input
                    id="budget-amount"
                    type="number"
                    step="0.01"
                    placeholder="0.00"
                    value={newBudget.amount}
                    onChange={(e) => setNewBudget(prev => ({ ...prev, amount: e.target.value }))}
                    required
                    data-testid="input-budget-amount"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit" data-testid="button-save-budget">
                  Save Budget
                </Button>
                <Button 
                  type="button" 
                  variant="outline" 
                  onClick={() => setShowAddForm(false)}
                  data-testid="button-cancel-budget"
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Budget Tracker */}
      <BudgetTracker onEditBudget={handleEditBudget} />
    </div>
  );
}