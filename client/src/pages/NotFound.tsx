import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-4">
      <h1 className="text-4xl font-bold text-muted-foreground" data-testid="text-404-title">404</h1>
      <h2 className="text-xl font-semibold">Page Not Found</h2>
      <p className="text-muted-foreground text-center max-w-md">
        The page you're looking for doesn't exist. It might have been moved or deleted.
      </p>
      <Button asChild data-testid="button-back-home">
        <a href="/">
          <Home className="h-4 w-4 mr-2" />
          Back to Dashboard
        </a>
      </Button>
    </div>
  );
}