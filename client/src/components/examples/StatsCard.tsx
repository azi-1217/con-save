import StatsCard from '../StatsCard';
import { DollarSign, TrendingUp, Target } from 'lucide-react';

export default function StatsCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
    </div>
  );
}