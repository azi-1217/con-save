import ExpenseForm from "@/components/ExpenseForm";

export default function AddExpense() {
  const handleExpenseSubmit = (data: any) => {
    console.log("New expense submitted:", data);
    // todo: remove mock functionality - integrate with real backend
  };

  return (
    <div className="p-6 max-w-2xl">
      <div className="mb-6">
        <h1 className="text-3xl font-bold" data-testid="text-add-expense-title">Add Expense</h1>
        <p className="text-muted-foreground">Record a new expense to track your spending</p>
      </div>
      
      <ExpenseForm onSubmit={handleExpenseSubmit} />
    </div>
  );
}