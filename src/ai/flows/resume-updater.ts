'use server';

/**
 * @fileOverview This file defines a Genkit flow for updating the bio blog content based on a new resume.
 *
 * The flow takes a resume as input and updates the corresponding sections in the bio blog.
 * It exports the `updateResume` function, the `ResumeUpdaterInput` type, and the `ResumeUpdaterOutput` type.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ResumeUpdaterInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The text content of the resume to be used for updating the bio blog.'),
  currentBioBlogContent: z
    .string()
    .describe('The current content of the bio blog that needs to be updated.'),
});
export type ResumeUpdaterInput = z.infer<typeof ResumeUpdaterInputSchema>;

const ResumeUpdaterOutputSchema = z.object({
  updatedBioBlogContent: z
    .string()
    .describe('The updated content of the bio blog after incorporating information from the resume.'),
});
export type ResumeUpdaterOutput = z.infer<typeof ResumeUpdaterOutputSchema>;

export async function updateResume(input: ResumeUpdaterInput): Promise<ResumeUpdaterOutput> {
  return resumeUpdaterFlow(input);
}

const resumeUpdaterPrompt = ai.definePrompt({
  name: 'resumeUpdaterPrompt',
  input: {schema: ResumeUpdaterInputSchema},
  output: {schema: ResumeUpdaterOutputSchema},
  prompt: `You are an expert at updating online bio blogs from resume data.

  Given the current bio blog content and the content of a resume, you will intelligently update the bio blog to reflect the new information in the resume.

  Current Bio Blog Content: {{{currentBioBlogContent}}}

  Resume Content: {{{resumeText}}}

  Output the complete updated bio blog content.
  Follow the instructions related to colors, fonts and overall style to match a modern design like the new GCP console:

  - The overall design should be clean, spacious, and professional.
  - Use a white background for content cards (#FFFFFF) and a light gray background for the main page (#F8F9FA).
  - The primary color for interactive elements (like links and buttons) should be a bright, accessible blue (e.g., #4285F4).
  - Use 'Inter' as the main font for its clean and modern look.
  - Content should be organized into cards with subtle shadows and rounded corners (approx. 8px).
  - Use minimalist icons from the Lucide icon set to visually represent sections.
  - Ensure generous whitespace between elements and sections to improve readability.
  - Emulate the structure of GCP Console for intuitive navigation and layout.
  `,
});

const resumeUpdaterFlow = ai.defineFlow(
  {
    name: 'resumeUpdaterFlow',
    inputSchema: ResumeUpdaterInputSchema,
    outputSchema: ResumeUpdaterOutputSchema,
  },
  async input => {
    const {output} = await resumeUpdaterPrompt(input);
    return output!;
  }
);
