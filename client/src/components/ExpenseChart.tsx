import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from "recharts";

// Mock data for demonstration - todo: remove mock functionality
const categoryData = [
  { name: "Food & Dining", value: 400, color: "hsl(var(--chart-1))" },
  { name: "Transportation", value: 200, color: "hsl(var(--chart-2))" },
  { name: "Entertainment", value: 150, color: "hsl(var(--chart-3))" },
  { name: "Shopping", value: 100, color: "hsl(var(--chart-4))" },
  { name: "Other", value: 50, color: "hsl(var(--chart-5))" },
];

const monthlyData = [
  { month: "Jul", amount: 800 },
  { month: "Aug", amount: 950 },
  { month: "Sep", amount: 1100 },
  { month: "Oct", amount: 900 },
  { month: "Nov", amount: 1200 },
  { month: "Dec", amount: 900 },
];

interface ExpenseChartProps {
  type: "category" | "monthly";
  title: string;
}

export default function ExpenseChart({ type, title }: ExpenseChartProps) {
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
        <Tooltip formatter={(value) => [`$${value}`, "Amount"]} />
      </PieChart>
    </ResponsiveContainer>
  );

  const renderMonthlyChart = () => (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={monthlyData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="month" />
        <YAxis />
        <Tooltip formatter={(value) => [`$${value}`, "Amount"]} />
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
        {type === "category" && (
          <div className="grid grid-cols-2 gap-2 mt-4">
            {categoryData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-xs text-muted-foreground">{item.name}</span>
                <span className="text-xs font-medium ml-auto">${item.value}</span>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}