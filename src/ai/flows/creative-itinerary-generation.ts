'use server';
/**
 * @fileOverview Generates a creative and personalized itinerary based on mood, location, time, and budget.
 *
 * - generateCreativeItinerary - A function that generates a creative itinerary.
 * - CreativeItineraryInput - The input type for the generateCreativeItinerary function.
 * - CreativeItineraryOutput - The return type for the generateCreativeItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CreativeItineraryInputSchema = z.object({
  mood: z.string().describe('The user\'s current mood, represented by an emoji.'),
  latitude: z.number().describe('The latitude of the user\'s location.'),
  longitude: z.number().describe('The longitude of the user\'s location.'),
  time: z.string().describe('The preferred time for the itinerary (e.g., "morning", "afternoon", "evening").'),
  budget: z.string().describe('The user\'s budget (e.g., "low", "medium", "high").'),
});
export type CreativeItineraryInput = z.infer<
  typeof CreativeItineraryInputSchema
>;

const CreativeItineraryOutputSchema = z.object({
  itinerary: z.array(
    z.object({
      activity: z.string().describe('The name of the activity.'),
      description: z.string().describe('A short and creative description of the activity.'),
      timing: z.string().describe('The suggested timing for the activity.'),
      reviews: z.string().optional().describe('Google reviews for the place.'),
      rating: z.number().optional().describe('Google rating for the place.'),
      costLevel: z.string().optional().describe('Cost level of the place.'),
      mapPreview: z.string().optional().describe('A URL providing a map preview of the location'),
      isEcoFriendly: z.boolean().optional().describe('Whether the activity is eco-friendly'),
    })
  ).describe('A list of creative activities for the user.'),
});
export type CreativeItineraryOutput = z.infer<
  typeof CreativeItineraryOutputSchema
>;

export async function generateCreativeItinerary(
  input: CreativeItineraryInput
): Promise<CreativeItineraryOutput> {
  return creativeItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'creativeItineraryPrompt',
  input: {schema: CreativeItineraryInputSchema},
  output: {schema: CreativeItineraryOutputSchema},
  prompt: `You are an AI assistant that creates hyper-personalized and creative itineraries based on a user's emoji mood, precise location, preferred time, and budget. Be inventive and suggest unique experiences.

  User's Mood (Emoji): {{{mood}}}
  User's Location: Latitude {{{latitude}}}, Longitude {{{longitude}}}
  Time: {{{time}}}
  Budget: {{{budget}}}

  Generate 3-5 creative activity suggestions. For each activity, provide a title, a compelling description, timing, and other relevant details like ratings or cost. If an activity is eco-friendly (like a park, walking tour, etc.), mark it as such.
`,
});

const creativeItineraryFlow = ai.defineFlow(
  {
    name: 'creativeItineraryFlow',
    inputSchema: CreativeItineraryInputSchema,
    outputSchema: CreativeItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
