import { Button } from "@/components/ui/button";
import { Users } from "lucide-react";

export default function CommunityPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold font-headline">Community</h1>
      <p className="text-muted-foreground">Connect with friends and share your plans.</p>

      <div className="mt-6 flex flex-col items-center justify-center text-center border-2 border-dashed rounded-lg p-12 bg-white">
        <Users className="h-16 w-16 text-muted-foreground" />
        <h2 className="mt-4 text-xl font-semibold">Coming Soon!</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The community hub is under construction. Soon you'll be able to send requests and share plans with friends.
        </p>
        <Button className="mt-4" disabled>Notify Me</Button>
      </div>
    </div>
  );
}
