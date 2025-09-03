import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Heart } from "lucide-react";

export default function MyTripsPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold font-headline">My Trips</h1>
      <p className="text-muted-foreground">Here are all the itineraries you've saved.</p>
      
      <div className="mt-6 flex flex-col items-center justify-center text-center border-2 border-dashed rounded-lg p-12 bg-white">
        <Heart className="h-16 w-16 text-muted-foreground" />
        <h2 className="mt-4 text-xl font-semibold">No Saved Trips Yet</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          When you generate an itinerary you love, you can save it here for later.
        </p>
      </div>
    </div>
  );
}
