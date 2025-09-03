'use client';

import React, { useState } from 'react';
import { generateItinerary, MoodBasedItineraryOutput } from '@/ai/flows/mood-based-itinerary-generation';
import { MoodForm } from '@/components/mood-form';
import { ItineraryCard } from '@/components/itinerary-card';
import { SurpriseMe } from '@/components/surprise-me';
import { Skeleton } from '@/components/ui/skeleton';
import { Bot } from 'lucide-react';

export default function DashboardPage() {
  const [itinerary, setItinerary] = useState<MoodBasedItineraryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFormSubmit = async (data: { mood: string; timeWindow: string; budget: string }) => {
    setIsLoading(true);
    setError(null);
    setItinerary(null);
    try {
      const result = await generateItinerary(data);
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
          <h1 className="text-3xl font-bold font-headline">Dashboard</h1>
          <p className="text-muted-foreground">How are you feeling today? Let&apos;s plan something amazing.</p>
        </div>
        <SurpriseMe />
      </div>
      
      <MoodForm onSubmit={handleFormSubmit} isLoading={isLoading} />

      {isLoading && (
        <div className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-[250px] w-full rounded-lg" />
            <Skeleton className="h-[250px] w-full rounded-lg" />
            <Skeleton className="h-[250px] w-full rounded-lg" />
          </div>
        </div>
      )}

      {error && <p className="text-destructive">{error}</p>}
      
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
              Try adjusting your preferences and generate again.
            </p>
          </div>
      )}
    </div>
  );
}
