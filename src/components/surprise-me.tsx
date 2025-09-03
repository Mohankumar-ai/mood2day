
'use client';

import React, { useState } from 'react';
import { Gift, Leaf, Loader2, MapPin, Star, X, Sparkles } from 'lucide-react';
import { surpriseMe, SurpriseMeOutput } from '@/ai/flows/surprise-me-mode-location-based-suggestions';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import Image from 'next/image';

export function SurpriseMe() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<SurpriseMeOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleSurprise = () => {
    setIsLoading(true);
    setError(null);
    setSuggestion(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      setIsLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const result = await surpriseMe({ latitude, longitude });
          setSuggestion(result);
          toast({
            title: "🎉 Surprise! We found a place for you!",
            description: result.placeName,
          });
        } catch (e) {
          setError('Could not find a surprise for you. Please try again later.');
          console.error(e);
        } finally {
          setIsLoading(false);
        }
      },
      (error) => {
        switch (error.code) {
          case error.PERMISSION_DENIED:
            setError('You denied the request for Geolocation. Please enable it in your browser settings to use this feature.');
            break;
          case error.POSITION_UNAVAILABLE:
            setError('Location information is unavailable.');
            break;
          case error.TIMEOUT:
            setError('The request to get user location timed out.');
            break;
          default:
            setError('An unknown error occurred.');
            break;
        }
        setIsLoading(false);
      }
    );
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button
          variant="default"
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-6 rounded-xl shadow-lg"
        >
          <Sparkles className="mr-2 h-5 w-5" />
          Surprise Me!
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>A Surprise is Waiting!</DialogTitle>
          <DialogDescription>
            Allow us to access your location to find a spontaneous adventure near you.
          </DialogDescription>
        </DialogHeader>
        
        {!suggestion && !isLoading && !error && (
            <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
                <Gift className="h-16 w-16 text-primary" />
                <p>Click the button below to get a surprise recommendation based on your current location.</p>
                <Button onClick={handleSurprise}>Find my surprise</Button>
            </div>
        )}

        {isLoading && (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4">Finding a surprise near you...</p>
          </div>
        )}

        {error && (
          <div className="text-center p-4 text-destructive bg-destructive/10 rounded-md">
            <p>{error}</p>
          </div>
        )}

        {suggestion && (
          <Card className="border-none shadow-none">
            <CardContent className="p-0">
                <Image
                    src={suggestion.mapPreviewUrl || `https://picsum.photos/400/200`}
                    alt={`Map of ${suggestion.placeName}`}
                    width={400}
                    height={200}
                    className="rounded-t-lg object-cover w-full h-40"
                    data-ai-hint="map city"
                />
                <div className="p-4">
                    <div className="flex justify-between items-start mb-2">
                        <h3 className="font-headline text-lg">{suggestion.placeName}</h3>
                        {suggestion.ecoFriendly && (
                            <Badge variant="secondary" className="bg-primary/20 text-primary-foreground border-primary/30 shrink-0">
                                <Leaf className="mr-1 h-3 w-3" />
                                Eco-Friendly
                            </Badge>
                        )}
                    </div>

                    <div className="flex items-center text-sm mb-2">
                        <Star className="mr-2 h-4 w-4 text-accent fill-accent" />
                        <span className="font-semibold">{suggestion.rating}</span>
                         <span className="text-muted-foreground ml-1">({suggestion.reviews})</span>
                    </div>

                    <p className="text-sm text-muted-foreground mb-2">Cost: {suggestion.costLevel}</p>
                </div>
            </CardContent>
            <CardFooter>
                 <Button asChild className="w-full">
                    <a href={suggestion.mapPreviewUrl} target="_blank" rel="noopener noreferrer">
                      <MapPin className="mr-2 h-4 w-4" />
                      Take me there!
                    </a>
                  </Button>
            </CardFooter>
          </Card>
        )}
        
        <DialogFooter>
          <Button variant="outline" onClick={() => setIsOpen(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}


    