'use server';
/**
 * @fileOverview AI agent that suggests eco-friendly itineraries.
 *
 * - suggestEcoFriendlyItinerary - A function that generates an eco-friendly itinerary.
 * - SuggestEcoFriendlyItineraryInput - The input type for the suggestEcoFriendlyItinerary function.
 * - SuggestEcoFriendlyItineraryOutput - The return type for the suggestEcoFriendlyItinerary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestEcoFriendlyItineraryInputSchema = z.object({
  mood: z.string().describe('The user\'s current mood.'),
  location: z
    .string()
    .describe('The user\'s current location (city, state).'),
  timeWindow: z.string().describe('The preferred time window for the itinerary (e.g., morning, afternoon, evening).'),
  budget: z.string().describe('The user\'s budget (e.g., low, medium, high).'),
});
export type SuggestEcoFriendlyItineraryInput = z.infer<
  typeof SuggestEcoFriendlyItineraryInputSchema
>;

const SuggestEcoFriendlyItineraryOutputSchema = z.object({
  itinerary: z.array(
    z.object({
      activity: z.string().describe('The name of the activity.'),
      description: z.string().describe('A short description of the activity.'),
      time: z.string().describe('The time for the activity.'),
      ecoFriendly: z.boolean().describe('Whether the activity is eco-friendly.'),
    })
  ).
describe('A list of activities for the itinerary.'),
});
export type SuggestEcoFriendlyItineraryOutput = z.infer<
  typeof SuggestEcoFriendlyItineraryOutputSchema
>;

export async function suggestEcoFriendlyItinerary(
  input: SuggestEcoFriendlyItineraryInput
): Promise<SuggestEcoFriendlyItineraryOutput> {
  return suggestEcoFriendlyItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestEcoFriendlyItineraryPrompt',
  input: {schema: SuggestEcoFriendlyItineraryInputSchema},
  output: {schema: SuggestEcoFriendlyItineraryOutputSchema},
  prompt: `You are an AI assistant designed to create eco-friendly itineraries for users based on their mood, location, time window and budget.

  Prioritize activities that are eco-friendly, such as walking routes, cycling spots, parks, and public transit options.

  Mood: {{{mood}}}
  Location: {{{location}}}
  Time Window: {{{timeWindow}}}
  Budget: {{{budget}}}

  Create an itinerary with activities and descriptions.
  Indicate which activities are eco-friendly.
  Activities must reflect mood, location, time and adhere to budget.
`,
});

const suggestEcoFriendlyItineraryFlow = ai.defineFlow(
  {
    name: 'suggestEcoFriendlyItineraryFlow',
    inputSchema: SuggestEcoFriendlyItineraryInputSchema,
    outputSchema: SuggestEcoFriendlyItineraryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
