'use server';
/**
 * @fileOverview Generates personalized activity plans based on user mood.
 *
 * - generateItinerary - A function that generates an itinerary based on the user's mood.
 * - MoodBasedItineraryInput - The input type for the generateItinerary function.
 * - MoodBasedItineraryOutput - The return type for the generateItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MoodBasedItineraryInputSchema = z.object({
  mood: z.string().describe('The current mood of the user.'),
  timeWindow: z.string().optional().describe('The time window for the activity plan (e.g., morning, afternoon, evening).'),
  budget: z.string().optional().describe('The budget for the activity plan (e.g., low, medium, high).'),
});

export type MoodBasedItineraryInput = z.infer<typeof MoodBasedItineraryInputSchema>;

const MoodBasedItineraryOutputSchema = z.object({
  itinerary: z.array(
    z.object({
      activity: z.string().describe('The name of the activity.'),
      description: z.string().describe('A description of the activity.'),
      timing: z.string().describe('The suggested timing for the activity.'),
      reviews: z.string().optional().describe('Google reviews for the place.'),
      rating: z.number().optional().describe('Google rating for the place.'),
      costLevel: z.string().optional().describe('Cost level of the place.'),
      mapPreview: z.string().optional().describe('A URL providing a map preview of the location'),
      isEcoFriendly: z.boolean().optional().describe('Whether the activity is eco-friendly'),
    })
  ).describe('A list of activity plans for the user.'),
});

export type MoodBasedItineraryOutput = z.infer<typeof MoodBasedItineraryOutputSchema>;

export async function generateItinerary(input: MoodBasedItineraryInput): Promise<MoodBasedItineraryOutput> {
  return moodBasedItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'moodBasedItineraryPrompt',
  input: {schema: MoodBasedItineraryInputSchema},
  output: {schema: MoodBasedItineraryOutputSchema},
  prompt: `You are an AI-powered day planner that generates personalized activity plans based on the user's mood.

  Generate 2-3 activity plans with timings, reviews, ratings, cost level, and map previews, tailored to how the user is feeling.
  Highlight walking routes, cycling spots, parks, and public transit options with a green eco-badge.

  Mood: {{{mood}}}
  Time Window: {{{timeWindow}}}
  Budget: {{{budget}}}

  Format the output as a JSON object matching the schema definition.
  `,
});

const moodBasedItineraryFlow = ai.defineFlow(
  {
    name: 'moodBasedItineraryFlow',
    inputSchema: MoodBasedItineraryInputSchema,
    outputSchema: MoodBasedItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
