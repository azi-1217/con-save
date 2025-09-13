import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Edit, Trash2 } from "lucide-react";

interface ExpenseCardProps {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
}

export default function ExpenseCard({ 
  id, 
  amount, 
  category, 
  description, 
  date, 
  onEdit, 
  onDelete 
}: ExpenseCardProps) {
  const handleEdit = () => {
    onEdit?.(id);
    console.log(`Edit expense ${id}`);
  };

  const handleDelete = () => {
    onDelete?.(id);
    console.log(`Delete expense ${id}`);
  };

  return (
    <Card className="hover-elevate" data-testid={`card-expense-${id}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-semibold text-lg" data-testid={`text-amount-${id}`}>
                ₱{amount.toFixed(2)}
              </span>
              <Badge variant="secondary" data-testid={`badge-category-${id}`}>
                {category}
              </Badge>
            </div>
            <p className="text-muted-foreground text-sm mb-1" data-testid={`text-description-${id}`}>
              {description}
            </p>
            <p className="text-xs text-muted-foreground" data-testid={`text-date-${id}`}>
              {date}
            </p>
          </div>
          <div className="flex gap-1">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleEdit}
              data-testid={`button-edit-${id}`}
            >
              <Edit className="h-3 w-3" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleDelete}
              data-testid={`button-delete-${id}`}
            >
              <Trash2 className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}