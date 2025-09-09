'use server';

/**
 * @fileOverview Generates a summary of monthly spending habits.
 *
 * - generateMonthlySpendingSummary - A function that generates a summary of monthly spending habits.
 * - MonthlySpendingSummaryInput - The input type for the generateMonthlySpendingSummary function.
 * - MonthlySpendingSummaryOutput - The return type for the generateMonthlySpendingSummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const MonthlySpendingSummaryInputSchema = z.object({
  transactions: z.array(
    z.object({
      category: z.string().describe('The category of the transaction.'),
      amount: z.number().describe('The amount of the transaction.'),
      description: z.string().optional().describe('A description of the transaction.'),
    })
  ).describe('A list of transactions for the month.'),
  month: z.string().describe('The month for which to generate the spending summary.'),
  currency: z.string().describe('The currency of the transactions, e.g., USD'),
});

export type MonthlySpendingSummaryInput = z.infer<typeof MonthlySpendingSummaryInputSchema>;

const MonthlySpendingSummaryOutputSchema = z.object({
  summary: z.string().describe('A summary of the user\'s spending habits for the month.'),
});

export type MonthlySpendingSummaryOutput = z.infer<typeof MonthlySpendingSummaryOutputSchema>;

export async function generateMonthlySpendingSummary(input: MonthlySpendingSummaryInput): Promise<MonthlySpendingSummaryOutput> {
  return monthlySpendingSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'monthlySpendingSummaryPrompt',
  input: {
    schema: MonthlySpendingSummaryInputSchema,
  },
  output: {
    schema: MonthlySpendingSummaryOutputSchema,
  },
  prompt: `You are a personal finance assistant. Generate a brief summary of spending habits for the month. Highlight the areas where the most money was spent.

Transactions for {{month}} (in {{currency}}):
{{#each transactions}}
- Category: {{category}}, Amount: {{amount}}{{#if description}}, Description: {{description}}{{/if}}
{{/each}}

Summary:`,
});

const monthlySpendingSummaryFlow = ai.defineFlow(
  {
    name: 'monthlySpendingSummaryFlow',
    inputSchema: MonthlySpendingSummaryInputSchema,
    outputSchema: MonthlySpendingSummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
