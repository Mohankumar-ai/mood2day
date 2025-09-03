import { Button } from "@/components/ui/button";
import { Compass } from "lucide-react";

export default function DiscoverPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold font-headline">Discover</h1>
      <p className="text-muted-foreground">Find inspiration for your next adventure.</p>

      <div className="mt-6 flex flex-col items-center justify-center text-center border-2 border-dashed rounded-lg p-12 bg-white">
        <Compass className="h-16 w-16 text-muted-foreground" />
        <h2 className="mt-4 text-xl font-semibold">Coming Soon!</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Our Discover page is under construction. Soon you'll be able to find amazing trips and activities.
        </p>
        <Button className="mt-4" disabled>Notify Me</Button>
      </div>
    </div>
  );
}
