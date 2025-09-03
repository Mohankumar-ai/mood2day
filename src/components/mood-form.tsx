'use client';

import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Wand2 } from 'lucide-react';

const formSchema = z.object({
  mood: z.string().min(3, 'Please describe your mood a bit more.'),
  timeWindow: z.string(),
  budget: z.string(),
});

type MoodFormValues = z.infer<typeof formSchema>;

interface MoodFormProps {
  onSubmit: (data: MoodFormValues) => void;
  isLoading: boolean;
}

export function MoodForm({ onSubmit, isLoading }: MoodFormProps) {
  const form = useForm<MoodFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      mood: '',
      timeWindow: 'afternoon',
      budget: 'medium',
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle>Plan Your Day</CardTitle>
        <CardDescription>Tell us your mood and preferences, and our AI will create the perfect day for you.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="mood"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>What's your mood?</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., feeling adventurous, looking for a chill vibe, or just happy..." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="timeWindow"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Time Window</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a time window" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="morning">Morning</SelectItem>
                        <SelectItem value="afternoon">Afternoon</SelectItem>
                        <SelectItem value="evening">Evening</SelectItem>
                        <SelectItem value="full-day">Full Day</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Budget</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your budget" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="low">Low (Free)</SelectItem>
                        <SelectItem value="medium">Medium ($)</SelectItem>
                        <SelectItem value="high">High ($$)</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <Button type="submit" disabled={isLoading} className="w-full md:w-auto">
              {isLoading ? (
                'Generating...'
              ) : (
                <>
                  <Wand2 className="mr-2 h-4 w-4" /> Generate Itinerary
                </>
              )}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
