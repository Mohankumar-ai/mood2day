// The SurpriseMeModeLocationBasedSuggestions flow uses the user's location to suggest nearby interesting places.

'use server';

/**
 * @fileOverview A flow that suggests nearby interesting places based on the user's location when the 'Surprise Me' mode is enabled.
 *
 * - surpriseMe - A function that handles the process of suggesting nearby places.
 * - SurpriseMeInput - The input type for the surpriseMe function.
 * - SurpriseMeOutput - The return type for the surpriseMe function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SurpriseMeInputSchema = z.object({
  latitude: z.number().describe('The latitude of the user.'),
  longitude: z.number().describe('The longitude of the user.'),
});
export type SurpriseMeInput = z.infer<typeof SurpriseMeInputSchema>;

const SurpriseMeOutputSchema = z.object({
  placeName: z.string().describe('The name of the suggested place.'),
  rating: z.number().describe('The rating of the suggested place.'),
  reviews: z.string().describe('Google reviews of the place'),
  costLevel: z.string().describe('The cost level of the suggested place.'),
  mapPreviewUrl: z.string().describe('The URL for a map preview of the location.'),
  ecoFriendly: z.boolean().describe('Whether the place is eco-friendly, e.g. a park or walking route'),
});

export type SurpriseMeOutput = z.infer<typeof SurpriseMeOutputSchema>;

export async function surpriseMe(input: SurpriseMeInput): Promise<SurpriseMeOutput> {
  return surpriseMeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'surpriseMePrompt',
  input: {schema: SurpriseMeInputSchema},
  output: {schema: SurpriseMeOutputSchema},
  prompt: `You are a helpful assistant that suggests interesting places near the user's location. The user has enabled "Surprise Me" mode, so you should proactively suggest a place based on their current location.\n\nLatitude: {{{latitude}}}\nLongitude: {{{longitude}}}\n\nConsider suggesting places like cafes, parks, events, or other venues that the user might find interesting. Provide the place name, rating, Google reviews, cost level, and a map preview URL. Also indicate whether the place is eco-friendly.\n\nOutput in JSON format.`,
});

const surpriseMeFlow = ai.defineFlow(
  {
    name: 'surpriseMeFlow',
    inputSchema: SurpriseMeInputSchema,
    outputSchema: SurpriseMeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
