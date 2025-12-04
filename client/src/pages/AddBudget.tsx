import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { insertBudgetSchema, type Category } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { ArrowLeft } from "lucide-react";
import { z } from "zod";

const budgetFormSchema = insertBudgetSchema.extend({
  monthlyLimit: z.string().min(1, "Monthly limit is required")
});

type BudgetData = z.infer<typeof budgetFormSchema>;

export default function AddBudget() {
  const { toast } = useToast();

  // Fetch categories for the select dropdown
  const { data: categories = [] } = useQuery<Category[]>({
    queryKey: ['/api/categories'],
  });

  // Create budget mutation
  const createBudgetMutation = useMutation({
    mutationFn: async (data: BudgetData) => {
      return apiRequest('POST', '/api/budgets', {
        ...data,
        monthlyLimit: parseFloat(data.monthlyLimit),
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/budgets'] });
      queryClient.invalidateQueries({ queryKey: ['/api/analytics/stats'] });
      toast({
        title: "Budget Created",
        description: "Your budget has been successfully created.",
      });
      form.reset();
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to create budget. Please try again.",
        variant: "destructive",
      });
      console.error("Error creating budget:", error);
    },
  });

  const form = useForm<BudgetData>({
    resolver: zodResolver(budgetFormSchema),
    defaultValues: {
      category: "",
      monthlyLimit: "",
    },
  });

  const onSubmit = (data: BudgetData) => {
    createBudgetMutation.mutate(data);
  };

  return (
    <div className="container mx-auto p-4 md:p-6 max-w-2xl">
      <div className="flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
        <Button variant="ghost" size="icon" asChild data-testid="button-back">
          <a href="/">
            <ArrowLeft className="h-4 w-4" />
          </a>
        </Button>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold" data-testid="text-add-budget-title">Add Budget</h1>
          <p className="text-sm md:text-base text-muted-foreground">Set a spending limit for a category</p>
        </div>
      </div>

      <Card data-testid="card-budget-form">
        <CardHeader>
          <CardTitle>Budget Details</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="category"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Category</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger data-testid="select-category">
                          <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {categories.map((category) => (
                          <SelectItem key={category.id} value={category.name}>
                            {category.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="monthlyLimit"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Monthly Limit (₱)</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        step="0.01"
                        min="0"
                        placeholder="500.00"
                        data-testid="input-monthly-limit"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={createBudgetMutation.isPending}
                  data-testid="button-create-budget"
                >
                  {createBudgetMutation.isPending ? "Creating..." : "Create Budget"}
                </Button>
                <Button variant="outline" asChild data-testid="button-cancel">
                  <a href="/">Cancel</a>
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}