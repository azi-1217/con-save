import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useQuery } from "@tanstack/react-query";
import type { Category } from "@shared/schema";

export default function Categories() {
  const { data: categories = [], isLoading } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  return (
    <div className="p-4 md:p-6 space-y-4 md:space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold" data-testid="text-categories-title">Categories</h1>
        <p className="text-sm md:text-base text-muted-foreground">View and manage expense categories</p>
      </div>

      {/* Categories List */}
      <Card data-testid="card-categories">
        <CardHeader>
          <CardTitle>All Categories</CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center text-muted-foreground">Loading categories...</div>
          ) : categories.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {categories.map((category) => (
                <div 
                  key={category.id} 
                  className="flex items-center gap-2 p-3 rounded-md border"
                  data-testid={`category-item-${category.id}`}
                >
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="font-medium">{category.name}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center text-muted-foreground">
              No categories found.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
