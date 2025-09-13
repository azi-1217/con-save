import ExpenseCard from '../ExpenseCard';

export default function ExpenseCardExample() {
  return (
    <div className="space-y-4 max-w-md">
      <ExpenseCard
        id="1"
        amount={12.50}
        category="Food"
        description="Lunch at local cafe"
        date="Dec 13, 2024"
      />
      <ExpenseCard
        id="2"
        amount={45.00}
        category="Transportation"
        description="Gas for car"
        date="Dec 12, 2024"
      />
    </div>
  );
}