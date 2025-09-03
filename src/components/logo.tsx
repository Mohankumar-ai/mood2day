import { Compass } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="bg-green-500 p-1.5 rounded-md">
        <Compass className="h-5 w-5 text-white" />
      </div>
      <div>
        <span className="text-lg font-bold tracking-tighter">MoodTrip</span>
        <p className="text-xs text-muted-foreground -mt-1">Social Adventure Planner</p>
      </div>
    </div>
  );
}
