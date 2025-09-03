

'use client';

import React, { useState, useEffect } from 'react';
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
  PartyPopper,
  Coffee,
  Sparkles,
  Utensils,
  Leaf,
  Plus,
  Mic,
  ArrowLeft,
  Sun,
  Clock,
  DollarSign,
  Loader2,
  Calendar,
  Wand2,
  Paintbrush,
  User,
  Crown,
  Zap,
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
import { Label } from "@/components/ui/label"
import { Input } from '@/components/ui/input';
import { format } from "date-fns"
import { Calendar as CalendarIcon } from "lucide-react"

import { Calendar as CalendarPicker } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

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

const budgetOptions = [
    { id: 'backpacker', icon: User, title: 'Backpacker', range: '₹1500-3500/day', description: 'Street food, hostels, public transport', details: 'Food: ₹800-1200・Activities: ₹400-800・Transport: ₹300-1000' },
    { id: 'budget', icon: User, title: 'Budget Traveler', range: '₹3500-7000/day', description: 'Local eateries, budget hotels, mixed transport', details: 'Food: ₹1500-2500・Activities: ₹1000-2000・Transport: ₹1000-2500' },
    { id: 'mid-range', icon: User, title: 'Mid-Range Explorer', range: '₹7000-15000/day', description: 'Good restaurants, nice hotels, comfortable travel', details: 'Food: ₹3000-5000・Activities: ₹2500-5000・Transport: ₹1500-5000' },
    { id: 'comfort', icon: User, title: 'Comfort Seeker', range: '₹15000-30000/day', description: 'Fine dining, quality hotels, premium experiences', details: 'Food: ₹6000-10000・Activities: ₹5000-10000・Transport: ₹4000-10000' },
    { id: 'luxury', icon: Crown, title: 'Luxury Traveler', range: '₹30000-60000/day', description: 'Michelin restaurants, luxury hotels, private transport', details: 'Food: ₹12000-20000・Activities: ₹8000-20000・Transport: ₹10000-20000' },
    { id: 'ultra-luxury', icon: Crown, title: 'Ultra Luxury', range: '₹60000+/day', description: 'The finest experiences money can buy', details: 'Sky\'s the limit for premium everything' },
]

const quickActivities = [
  { icon: Coffee, duration: '1 Hour', description: 'Quick coffee break activity' },
  { icon: Zap, duration: '2 Hours', description: 'Short afternoon adventure' },
  { icon: Clock, duration: '3 Hours', description: 'Half-day exploration' },
  { icon: Clock, duration: '4 Hours', description: 'Extended activity' },
  { icon: Sun, duration: '6 Hours', description: 'Most of the day' },
  { icon: Sun, duration: '8 Hours', description: 'Full day adventure' },
];

const multiDayTrips = [
  { duration: '1 Day', days: '1 day', description: 'Day trip adventure' },
  { duration: 'Weekend (2 Days)', days: '2 days', description: 'Extended exploration' },
  { duration: '3 Days', days: '3 days', description: 'Extended exploration' },
  { duration: '5 Days', days: '5 days', description: 'Work week escape' },
];

export default function DashboardPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [itinerary, setItinerary] =
    useState<CreativeItineraryOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  // Form State
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [moodDescription, setMoodDescription] = useState('');
  const [location, setLocation] = useState<{ latitude: number, longitude: number } | null>(null);
  const [selectedBudget, setSelectedBudget] = useState<string | null>(null);
  const [minBudget, setMinBudget] = useState('');
  const [maxBudget, setMaxBudget] = useState('');
  const [time, setTime] = useState<string | null>(null);
  const [date, setDate] = React.useState<Date | undefined>(new Date())
  const [startTime, setStartTime] = useState("")

  const totalSteps = 4;
  const progress = (currentStep / totalSteps) * 100;

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };
  
  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      toast({
        title: "Error",
        description: "Geolocation is not supported by your browser.",
        variant: "destructive"
      })
      return;
    }

    setIsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setIsLoading(false);
        toast({
          title: "Location Acquired!",
          description: "We've got your current location.",
        });
        nextStep();
      },
      (error) => {
        setIsLoading(false);
        setError('Could not get your location. Please ensure you have location services enabled.');
        toast({
            title: "Location Error",
            description: "Could not get your location. Please ensure you have location services enabled and try again.",
            variant: "destructive"
        })
      }
    );
  };

  const handleGenerateItinerary = async () => {
    if ((!selectedMood && !moodDescription) || !location || (!selectedBudget && !minBudget && !maxBudget) || !time) {
        toast({ title: "Please complete all steps.", variant: "destructive" });
        return;
    }

    setIsLoading(true);
    setError(null);
    setItinerary(null);

    try {
        let finalTime = time;
        if(date) {
            finalTime = `${time} on ${format(date, 'PPP')}`;
        }
        if(startTime) {
            finalTime = `${finalTime} starting at ${startTime}`
        }

        let budget;
        if (minBudget || maxBudget) {
            budget = `custom, from ₹${minBudget || '0'} to ₹${maxBudget || 'any'}`;
        } else {
            budget = selectedBudget!;
        }

        const result = await generateCreativeItinerary({
            mood: moodDescription || selectedMood!,
            latitude: location.latitude,
            longitude: location.longitude,
            time: finalTime,
            budget: budget,
        });
        setItinerary(result);
        setCurrentStep(totalSteps + 1); // Go to results view
    } catch (e) {
        setError("Sorry, we couldn't generate an itinerary at this time. Please try again later.");
        console.error(e);
         toast({
            title: "Generation Failed",
            description: "Sorry, we couldn't generate an itinerary at this time. Please try again later.",
            variant: "destructive"
        })
    } finally {
        setIsLoading(false);
    }
  }
  
  const startOver = () => {
    setCurrentStep(1);
    setItinerary(null);
    setSelectedMood(null);
    setMoodDescription('');
    setLocation(null);
    setSelectedBudget(null);
    setMinBudget('');
    setMaxBudget('');
    setTime(null);
    setDate(new Date());
    setStartTime("");
    setError(null);
  }

  return (
    <div className="flex-1 space-y-4 bg-white rounded-xl p-6 md:p-8">
        {itinerary ? (
            <div>
                <h1 className="text-3xl font-bold">Your Creative Itinerary!</h1>
                <p className="text-muted-foreground mt-2">Here are some ideas based on your mood. Enjoy!</p>
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mt-6">
                    {itinerary.itinerary.map((item, index) => (
                        <ItineraryCard key={index} item={item} />
                    ))}
                </div>
                 <div className="mt-8 flex justify-center">
                    <Button onClick={startOver}>
                        <Plus className="mr-2" />
                        Create Another Trip
                    </Button>
                </div>
            </div>
        ) : (
      <>
      <div className="flex items-center justify-between">
        {currentStep > 1 && <Button variant="ghost" onClick={prevStep}><ArrowLeft className="mr-2"/> Back</Button>}
        <div className="flex-grow"></div>
        <span className="text-sm text-muted-foreground">Step {currentStep} of {totalSteps}</span>
      </div>
      <div>
        <Progress value={progress} className="w-full h-2 mt-1" />
      </div>

      {currentStep === 1 && (
        <div className="animate-in fade-in">
            <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold">How are you feeling?</h1>
                <p className="text-muted-foreground mt-2">
                Your mood helps us find the perfect activities for you
                </p>
            </div>
            
            <div className="flex justify-center my-6">
                <SurpriseMe />
            </div>
            <p className="text-center text-sm text-muted-foreground -mt-4 mb-6">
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
            <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 mt-4">
                {moods.map(mood => (
                <button
                    key={mood.label}
                    onClick={() => {
                      setSelectedMood(mood.label.toLowerCase())
                      if(moodDescription) setMoodDescription("");
                    }}
                    className={cn(
                    'flex flex-col items-center justify-center p-4 rounded-lg border-2 transition-all text-center',
                    selectedMood === mood.label.toLowerCase()
                        ? 'border-primary bg-primary/10'
                        : 'border-transparent bg-gray-100 hover:bg-gray-200'
                    )}
                >
                    <div className="text-3xl mb-2 flex justify-center w-full">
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
                    onChange={e => {
                        setMoodDescription(e.target.value)
                        if(e.target.value) setSelectedMood(null);
                    }}
                    placeholder="Tell us more about how you're feeling or what you're looking for..."
                    className="pr-10"
                />
                <Mic className="absolute right-3 top-3 h-5 w-5 text-muted-foreground" />
                </div>
            </div>
            <div className="mt-8 flex justify-end">
                <Button onClick={nextStep} disabled={!selectedMood && !moodDescription}>Next <ArrowLeft className="transform rotate-180 ml-2"/></Button>
            </div>
        </div>
      )}

      {currentStep === 2 && (
        <div className="animate-in fade-in">
             <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold">Where to?</h1>
                <p className="text-muted-foreground mt-2">
                   Let's get your location for the adventure.
                </p>
            </div>
            <div className="mt-8 max-w-md mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><MapPin className="text-primary"/> Location</CardTitle>
                        <CardDescription>We need your location to find the best spots nearby.</CardDescription>
                    </CardHeader>
                    <CardContent>
                         <Button onClick={handleGetLocation} disabled={isLoading || !!location}>
                            {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Getting Location...</> : location ? 'Location Set! Continue...' : 'Use My Current Location'}
                        </Button>
                        {error && <p className="text-sm text-destructive mt-2">{error}</p>}
                    </CardContent>
                </Card>
            </div>
        </div>
      )}

      {currentStep === 3 && (
        <div className="animate-in fade-in">
             <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold">What's your budget?</h1>
                <p className="text-muted-foreground mt-2">
                   Choose a style or set a custom daily budget.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
                {budgetOptions.map(option => (
                     <button
                        key={option.id}
                        onClick={() => {
                            setSelectedBudget(option.id);
                            setMinBudget('');
                            setMaxBudget('');
                        }}
                        className={cn(
                        'p-4 rounded-lg border-2 transition-all text-left space-y-1',
                        selectedBudget === option.id
                            ? 'border-primary bg-primary/10'
                            : 'border-gray-200 bg-white hover:border-primary/50'
                        )}
                    >
                        <div className="flex justify-between items-start">
                             <div className="flex items-center gap-3">
                                <option.icon className="w-6 h-6 text-primary" />
                                <h3 className="font-semibold">{option.title}</h3>
                             </div>
                            <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">{option.range}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{option.description}</p>
                        <p className="text-xs text-muted-foreground pt-2">{option.details}</p>
                    </button>
                ))}
            </div>

            <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-muted-foreground">
                    OR SET A CUSTOM DAILY BUDGET
                </span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-lg mx-auto">
                <div className="space-y-2">
                    <Label htmlFor="min-budget">Minimum Daily Budget (₹)</Label>
                    <Input id="min-budget" type="number" placeholder="0" value={minBudget} onChange={e => { setMinBudget(e.target.value); setSelectedBudget(null); }} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="max-budget">Maximum Daily Budget (₹)</Label>
                    <Input id="max-budget" type="number" placeholder="No limit" value={maxBudget} onChange={e => { setMaxBudget(e.target.value); setSelectedBudget(null); }} />
                </div>
            </div>
            
            <div className="mt-8 flex justify-end">
                <Button onClick={nextStep} disabled={!selectedBudget && !minBudget && !maxBudget}>Continue to Timing</Button>
            </div>
        </div>
      )}
      
       {currentStep === 4 && (
        <div className="animate-in fade-in">
             <div className="text-center md:text-left">
                <h1 className="text-3xl font-bold">When and how long?</h1>
                <p className="text-muted-foreground mt-2">
                    From 1-hour micro-adventures to multi-week journeys.
                </p>
            </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                <div className="space-y-2">
                    <Label htmlFor="date" className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Date</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                            variant={"outline"}
                            className={cn(
                                "w-full justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                            )}
                            >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {date ? format(date, "PPP") : <span>Pick a date</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <CalendarPicker
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="start-time" className="flex items-center gap-2"><Clock className="w-4 h-4" /> Preferred Start Time</Label>
                    <Input id="start-time" type="time" placeholder="--:--" value={startTime} onChange={(e) => setStartTime(e.target.value)} />
                </div>
             </div>

             <h3 className="font-semibold text-lg mt-8 mb-4 flex items-center gap-2"><Sparkles className="w-5 h-5 text-primary" /> Quick Activities (Hours)</h3>
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {quickActivities.map(activity => (
                    <button
                        key={activity.duration}
                        onClick={() => setTime(activity.duration)}
                        className={cn(
                            'p-4 rounded-lg border-2 text-center space-y-2 transition-all',
                             time === activity.duration
                                ? 'border-primary bg-primary/10'
                                : 'bg-gray-100 hover:bg-gray-200 border-transparent'
                        )}
                    >
                       <activity.icon className="w-6 h-6 mx-auto text-primary" />
                       <p className="font-semibold">{activity.duration}</p>
                       <p className="text-xs text-muted-foreground">{activity.description}</p>
                    </button>
                ))}
             </div>

            <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-2 text-muted-foreground">
                    OR
                </span>
                </div>
            </div>
            
            <h3 className="font-semibold text-lg mb-4 flex items-center gap-2"><Sun className="w-5 h-5 text-primary" /> Multi-Day Trips</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                 {multiDayTrips.map(trip => (
                    <button
                        key={trip.duration}
                        onClick={() => setTime(trip.duration)}
                         className={cn(
                            'p-4 rounded-lg border-2 text-left space-y-1 transition-all',
                             time === trip.duration
                                ? 'border-primary bg-primary/10'
                                : 'bg-gray-100 hover:bg-gray-200 border-transparent'
                        )}
                    >
                        <div className="flex justify-between items-start">
                             <h4 className="font-semibold">{trip.duration}</h4>
                             <span className="text-xs bg-gray-200 text-gray-700 px-2 py-1 rounded-full">{trip.days}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">{trip.description}</p>
                    </button>
                ))}
            </div>

            <div className="mt-8 flex justify-center">
                <Button size="lg" onClick={handleGenerateItinerary} disabled={isLoading || !time}>
                    {isLoading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Generating...</> : <><Wand2 className="mr-2" /> Generate Itinerary</>}
                </Button>
            </div>
            {error && <p className="text-sm text-destructive mt-4 text-center">{error}</p>}
        </div>
      )}
      </>
        )}
    </div>
  );
}
