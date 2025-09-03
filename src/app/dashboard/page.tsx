'use client';

import React, { useState } from 'react';
import {
  generateCreativeItinerary,
  CreativeItineraryOutput,
} from '@/ai/flows/creative-itinerary-generation';
import { ItineraryCard } from '@/components/itinerary-card';
import { SurpriseMe } from '@/components/surprise-me';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Bot,
  MapPin,
  Smile,
  Frown,
  Meh,
  PartyPopper,
  Briefcase,
  Coffee,
  Sparkles,
  Utensils,
  Leaf,
  Plus,
  BookOpen,
  Mic,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Wand2 } from 'lucide-react';
import { Paintbrush } from 'lucide-react';

const moods = [
  { emoji: '😊', label: 'Happy', icon: Smile },
  { emoji: '😌', label: 'Relaxed', icon: Coffee },
  { emoji: '🎉', label: 'Party', icon: PartyPopper },
  { emoji: '🧗', label: 'Adventurous', icon: 'adventurous' },
  { emoji: '🎨', label: 'Creative', icon: Paintbrush },
  { emoji: '🤔', label: 'Curious', icon: 'curious' },
  { emoji: '🍜', label: 'Foodie', icon: Utensils },
  { emoji: '🌳', label: 'Nature', icon: Leaf },
  { emoji: '🌿', label: 'Eco-Friendly', icon: 'eco-friendly' },
];

export default function DashboardPage() {
  const [itinerary, setItinerary] =
    useState<CreativeItineraryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<string | null>('adventurous');
  const [moodDescription, setMoodDescription] = useState('');

  const handleFormSubmit = async () => {
    // This would proceed to the next step
    console.log('Selected Mood:', selectedMood);
    console.log('Mood Description:', moodDescription);
  };

  return (
    <div className="flex-1 space-y-4 bg-white rounded-xl p-6 md:p-8">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">Plan Your Perfect Adventure</h2>
        <span className="text-sm text-muted-foreground">Your Mood</span>
      </div>
      <div>
        <p className="text-sm text-muted-foreground">Step 1 of 6</p>
        <Progress value={16.67} className="w-full h-2 mt-1" />
      </div>

      <div className="text-center md:text-left">
        <h1 className="text-3xl font-bold">How are you feeling?</h1>
        <p className="text-muted-foreground mt-2">
          Your mood helps us find the perfect activities for you
        </p>
      </div>

      <div className="flex justify-center">
        <Button
          variant="default"
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-8 py-6 rounded-xl shadow-lg"
        >
          <Sparkles className="mr-2 h-5 w-5" />
          Surprise Me!
        </Button>
      </div>
      <p className="text-center text-sm text-muted-foreground">
        Let us find random amazing places near you
      </p>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-2 text-muted-foreground">
            OR CHOOSE YOUR MOOD
          </span>
        </div>
      </div>

      <h3 className="font-semibold text-lg">Pick your mood</h3>
      <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
        {moods.map(mood => (
          <button
            key={mood.label}
            onClick={() => setSelectedMood(mood.label.toLowerCase())}
            className={cn(
              'flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all',
              selectedMood === mood.label.toLowerCase()
                ? 'border-primary bg-primary/10'
                : 'border-transparent bg-gray-100 hover:bg-gray-200'
            )}
          >
            <div className="text-3xl mb-2">
              {mood.label === 'Adventurous' ? (
                <div className="w-8 h-8">
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M23.9482 3.2501C23.9482 3.2501 22.3621 15.1122 17.1896 15.6898C12.0172 16.2674 8.79309 11.0087 8.79309 11.0087L2.81033 13.3449L6.63792 19.3966L2.24137 22.8966L7.75861 26.3966L6.06895 32.5346L11.5862 30.7673L13.9655 36.7501L19.4827 32.8277L24.5172 36.1725L28.3448 29.8363L34.0517 31.9139L33.4828 25.4311L38.0172 21.6208L32.2069 18.5777L30.5172 12.7587L24.5172 14.526L23.9482 3.2501Z"
                      fill="#D1B89A"
                      stroke="#875F3B"
                      strokeWidth="1.5"
                    />
                  </svg>
                </div>
              ) : mood.label === 'Eco-Friendly' ? (
                <div className="w-8 h-8">
                  <svg
                    viewBox="0 0 40 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M20.0001 28.3333C20.0001 28.3333 31.6667 25 31.6667 16.6666C31.6667 8.33325 20.0001 1.66659 20.0001 1.66659C20.0001 1.66659 8.33341 8.33325 8.33341 16.6666C8.33341 25 20.0001 28.3333 20.0001 28.3333Z"
                      fill="#D4EDDA"
                    />
                    <path
                      d="M20 38.3333V27.5M20 27.5C25.8333 27.5 31.6667 24.1667 31.6667 16.6667C31.6667 9.16667 25.8333 5 20 5C14.1667 5 8.33333 9.16667 8.33333 16.6667C8.33333 24.1667 14.1667 27.5 20 27.5ZM16.6667 16.6667C16.6667 18.242 17.158 19.7827 18.0622 21.0667C18.9664 22.3506 20.2391 23.3333 21.6667 23.3333"
                      stroke="#4CAF50"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ) : mood.label === 'Curious' ? (
                '🤔'
              ) : mood.icon ? (
                React.createElement(mood.icon as React.ElementType, {
                  className: 'w-8 h-8',
                })
              ) : (
                mood.emoji
              )}
            </div>
            <div className="mt-2 text-sm font-medium">{mood.label}</div>
          </button>
        ))}
      </div>

      <div className="space-y-2 mt-6">
        <label htmlFor="mood-description" className="font-semibold text-lg">
          Or describe your mood
        </label>
        <div className="relative">
          <Textarea
            id="mood-description"
            value={moodDescription}
            onChange={e => setMoodDescription(e.target.value)}
            placeholder="Tell us more about how you're feeling or what you're looking for..."
            className="pr-10"
          />
          <Mic className="absolute right-3 top-3 h-5 w-5 text-muted-foreground" />
        </div>
      </div>
    </div>
  );
}
