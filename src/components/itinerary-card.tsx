'use client';

import { Leaf, MapPin, Send, Star, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { MoodBasedItineraryOutput } from '@/ai/flows/mood-based-itinerary-generation';
import { Separator } from './ui/separator';

type ItineraryItem = MoodBasedItineraryOutput['itinerary'][0];

interface ItineraryCardProps {
  item: ItineraryItem;
}

export function ItineraryCard({ item }: ItineraryCardProps) {
  const shareOnWhatsApp = () => {
    const text = `Check out this plan from Mood2DAY!\n\nActivity: ${item.activity}\nDescription: ${item.description}\nTiming: ${item.timing}`;
    const url = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };
  
  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
            <CardTitle className="font-headline text-xl mb-1">{item.activity}</CardTitle>
            {item.isEcoFriendly && (
                <Badge variant="secondary" className="bg-primary/20 text-primary-foreground border-primary/30 shrink-0">
                    <Leaf className="mr-1 h-3 w-3" />
                    Eco-Friendly
                </Badge>
            )}
        </div>
        <CardDescription>{item.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="flex items-center text-sm text-muted-foreground">
          <Clock className="mr-2 h-4 w-4" />
          <span>{item.timing}</span>
        </div>
        {item.rating && (
            <div className="flex items-center text-sm">
                <Star className="mr-2 h-4 w-4 text-accent fill-accent" />
                <span className="font-semibold">{item.rating}</span>
                <span className="text-muted-foreground ml-1">({item.reviews || 'No reviews'})</span>
            </div>
        )}
        {item.costLevel && (
            <Badge variant="outline">{item.costLevel}</Badge>
        )}
      </CardContent>
      <Separator className="my-2" />
      <CardFooter className="pt-4">
        <div className="flex w-full justify-between items-center">
        {item.mapPreview && (
          <Button variant="outline" asChild>
            <a href={item.mapPreview} target="_blank" rel="noopener noreferrer">
              <MapPin className="mr-2 h-4 w-4" />
              View on Map
            </a>
          </Button>
        )}
        <Button variant="ghost" size="icon" onClick={shareOnWhatsApp}>
          <Send className="h-4 w-4" />
          <span className="sr-only">Share</span>
        </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
