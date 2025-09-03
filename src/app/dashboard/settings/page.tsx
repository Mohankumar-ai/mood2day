import { ThemeToggle } from "@/components/theme-toggle";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Settings</h1>
        <p className="text-muted-foreground">Manage your account and app preferences.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Customize the look and feel of the app.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <Label htmlFor="theme">Theme</Label>
            <ThemeToggle />
          </div>
        </CardContent>
      </Card>
      
       <Card>
        <CardHeader>
          <CardTitle>Preferences</CardTitle>
          <CardDescription>Help us personalize your suggestions (Coming Soon).</CardDescription>
        </CardHeader>
        <CardContent className="opacity-50 pointer-events-none">
          {/* Placeholder for future preferences form */}
           <div className="space-y-4">
              <Label>Favorite food, beverages, activities...</Label>
           </div>
        </CardContent>
      </Card>
    </div>
  );
}
