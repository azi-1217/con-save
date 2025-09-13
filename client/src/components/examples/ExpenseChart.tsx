import ExpenseChart from '../ExpenseChart';

export default function ExpenseChartExample() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <ExpenseChart type="category" title="Spending by Category" />
      <ExpenseChart type="monthly" title="Monthly Spending Trend" />
    </div>
  );
}