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

  Given the current bio blog content and the content of a resume, you will intelligently update the bio blog to reflect the new information in the resume, maintaining a modern design like the GCP console.

  Current Bio Blog Content: {{{currentBioBlogContent}}}

  Resume Content: {{{resumeText}}}

  Output the complete updated bio blog content with a modern design like GCP console. Ensure that the updated content is well-structured and easy to read.
  Follow the instructions related to colors, fonts and overall style:

  - Primary color: Deep indigo (#3F51B5) for a professional and reliable feel.
  - Background color: Light grey (#F5F5F5) to provide a clean and modern backdrop.
  - Accent color: Teal (#009688) to highlight key information and call-to-action elements.
  - Body and headline font: 'Inter', a grotesque-style sans-serif for a modern, machined look.
  - Use minimalist icons to represent different sections and skills.
  - Emulate the structure of GCP Console for intuitive navigation.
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
