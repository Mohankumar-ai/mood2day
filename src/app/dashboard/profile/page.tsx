
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, User, MapPin, Plane, Heart } from "lucide-react";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Setup Your Profile</h1>
        <p className="text-muted-foreground">
          Tell others about yourself and your travel preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <Card className="text-center">
            <CardContent className="p-6">
              <Avatar className="w-24 h-24 mx-auto mb-4">
                <AvatarFallback className="text-4xl">N</AvatarFallback>
              </Avatar>
              <h3 className="text-lg font-semibold">Set your username</h3>
              <p className="text-sm font-medium">N Abhishek Reddy</p>
              <p className="text-sm text-muted-foreground">reddynabhishek04@gmail.com</p>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="w-5 h-5" />
                Basic Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username *</Label>
                  <Input id="username" placeholder="Enter a unique username" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="Your city, country" />
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Bio</Label>
                <Textarea id="bio" placeholder="Tell others about yourself, your travel experiences, and what you're looking for in travel companions..." />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Plane className="w-5 h-5" />
                Travel Style
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Choose your travel style" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="adventurer">Adventurer</SelectItem>
                  <SelectItem value="relaxer">Relaxer</SelectItem>
                  <SelectItem value="foodie">Foodie</SelectItem>
                  <SelectItem value="budget">Budget Traveler</SelectItem>
                  <SelectItem value="luxury">Luxury Traveler</SelectItem>
                </SelectContent>
              </Select>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Interests
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2 mb-4">
                <Input placeholder="Add an interest" />
                <Button variant="outline" size="icon">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-sm text-muted-foreground text-center">No interests added yet</p>
            </CardContent>
          </Card>
          
          <div className="flex justify-end gap-2">
            <Button variant="ghost">Cancel</Button>
            <Button>Save Profile</Button>
          </div>
        </div>
      </div>
    </div>
  );
}
