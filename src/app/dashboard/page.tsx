'use client';

import React, { useState } from 'react';
import { generateCreativeItinerary, CreativeItineraryOutput } from '@/ai/flows/creative-itinerary-generation';
import { ItineraryCard } from '@/components/itinerary-card';
import { SurpriseMe } from '@/components/surprise-me';
import { Skeleton } from '@/components/ui/skeleton';
import { Bot, MapPin, Smile, Frown, Meh, PartyPopper, Briefcase, Coffee } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

const moods = [
  { emoji: '😊', label: 'Happy', icon: Smile },
  { emoji: '😢', label: 'Sad', icon: Frown },
  { emoji: '😐', label: 'Neutral', icon: Meh },
  { emoji: '🎉', label: 'Adventurous', icon: PartyPopper },
  { emoji: '💼', label: 'Productive', icon: Briefcase },
  { emoji: '☕', label: 'Cozy', icon: Coffee },
];

export default function DashboardPage() {
  const [itinerary, setItinerary] = useState<CreativeItineraryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [location, setLocation] = useState<{ latitude: number; longitude: number } | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [time, setTime] = useState('afternoon');
  const [budget, setBudget] = useState('medium');
  const { toast } = useToast();

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setLocationError('Geolocation is not supported by your browser.');
      toast({ variant: 'destructive', title: 'Location Error', description: 'Geolocation is not supported by your browser.' });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setLocationError(null);
        toast({ title: 'Location Acquired!', description: 'We\'ve got your coordinates.' });
      },
      (error) => {
        setLocationError('Unable to retrieve your location. Please enable location services.');
        toast({ variant: 'destructive', title: 'Location Error', description: 'Please enable location services in your browser.' });
      }
    );
  };

  const handleFormSubmit = async () => {
    if (!selectedMood) {
      setError('Please select a mood.');
      return;
    }
    if (!location) {
      setError('Please allow location access.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setItinerary(null);
    
    try {
      const result = await generateCreativeItinerary({
        mood: selectedMood,
        latitude: location.latitude,
        longitude: location.longitude,
        time,
        budget,
      });
      setItinerary(result);
    } catch (e) {
      setError('Failed to generate itinerary. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex-1 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold font-headline">Create Your Day</h1>
          <p className="text-muted-foreground">Select your mood, time, and budget to get a personalized plan.</p>
        </div>
        <SurpriseMe />
      </div>
      
      <Card>
        <CardContent className="p-6 space-y-8">
          {/* Step 1: Mood Selection */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">1. How are you feeling?</h3>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
              {moods.map((mood) => (
                <button
                  key={mood.label}
                  onClick={() => setSelectedMood(mood.emoji)}
                  className={cn(
                    "flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all",
                    selectedMood === mood.emoji ? 'border-primary bg-primary/10' : 'border-transparent bg-muted/50 hover:bg-muted'
                  )}
                >
                  <div className="text-4xl">{mood.emoji}</div>
                  <div className="mt-2 text-sm font-medium">{mood.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Location */}
           <div className="space-y-4">
            <h3 className="font-semibold text-lg">2. Where are you?</h3>
             {location ? (
                <div className="flex items-center gap-2 p-3 rounded-lg bg-muted/50 text-sm">
                    <MapPin className="h-5 w-5 text-primary" />
                    <span>Location acquired! You're all set.</span>
                    <Button variant="link" onClick={handleGetLocation}>Change</Button>
                </div>
             ) : (
                <Button onClick={handleGetLocation} variant="outline">
                    <MapPin className="mr-2 h-4 w-4" />
                    Get My Current Location
                </Button>
             )}
             {locationError && <p className="text-sm text-destructive">{locationError}</p>}
          </div>

          {/* Step 3: Preferences & Generate */}
          <div className="space-y-4">
            <h3 className="font-semibold text-lg">3. Set your preferences</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <label className="text-sm font-medium">Time of day</label>
                    <Select value={time} onValueChange={setTime}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="morning">Morning</SelectItem>
                            <SelectItem value="afternoon">Afternoon</SelectItem>
                            <SelectItem value="evening">Evening</SelectItem>
                            <SelectItem value="full-day">Full Day</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <div>
                    <label className="text-sm font-medium">Budget</label>
                     <Select value={budget} onValueChange={setBudget}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                            <SelectItem value="low">Low (Free)</SelectItem>
                            <SelectItem value="medium">Medium ($)</SelectItem>
                            <SelectItem value="high">High ($$)</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
          </div>
          
          <Button onClick={handleFormSubmit} disabled={isLoading || !location || !selectedMood} size="lg" className="w-full">
            {isLoading ? 'Crafting your adventure...' : 'Generate My Itinerary'}
          </Button>
        </CardContent>
      </Card>
      
      {error && <p className="text-destructive">{error}</p>}

      {isLoading && (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-[250px] w-full rounded-lg" />
            <Skeleton className="h-[250px] w-full rounded-lg" />
            <Skeleton className="h-[250px] w-full rounded-lg" />
          </div>
        </div>
      )}
      
      {itinerary && itinerary.itinerary.length > 0 && (
        <div className="space-y-4">
           <h2 className="text-2xl font-bold font-headline">Your Personalized Itinerary</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {itinerary.itinerary.map((item, index) => (
              <ItineraryCard key={index} item={item} />
            ))}
          </div>
        </div>
      )}

      {itinerary && itinerary.itinerary.length === 0 && !isLoading && (
         <div className="text-center py-10 border rounded-lg bg-muted/20">
            <Bot className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No suggestions found</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Our AI couldn't find a perfect match. Try adjusting your preferences.
            </p>
          </div>
      )}
    </div>
  );
}
