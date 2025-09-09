"use client";

import { useState } from "react";
import { Bot, Loader2 } from "lucide-react";
import {
  generateMonthlySpendingSummary,
  type MonthlySpendingSummaryInput,
} from "@/ai/flows/monthly-spending-summary";
import { transactions } from "@/data/mock";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function MonthlySummary() {
  const [summary, setSummary] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleGenerateSummary = async () => {
    setIsLoading(true);
    setSummary("");
    try {
      const input: MonthlySpendingSummaryInput = {
        transactions: transactions
          .filter(t => t.type === 'expense')
          .map((t) => ({
            category: t.category,
            amount: t.amount,
            description: t.description,
          })),
        month: "Last Month", // Mocking month
        currency: "USD",
      };
      const result = await generateMonthlySpendingSummary(input);
      setSummary(result.summary);
    } catch (error) {
      console.error("Failed to generate summary:", error);
      setSummary("Sorry, I couldn't generate a summary at this time.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <CardHeader>
        <div className="flex items-start justify-between">
            <div>
                <CardTitle>AI Monthly Summary</CardTitle>
                <CardDescription>An AI-powered look at your spending.</CardDescription>
            </div>
            <Bot className="h-6 w-6 text-primary" />
        </div>
      </CardHeader>
      <CardContent className="min-h-[120px]">
        {isLoading && (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </div>
        )}
        {!isLoading && summary && (
          <p className="text-sm text-muted-foreground">{summary}</p>
        )}
        {!isLoading && !summary && (
            <div className="text-center text-sm text-muted-foreground flex flex-col items-center justify-center h-full pt-4">
                <p>Click the button below to generate a summary of your monthly spending habits.</p>
            </div>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerateSummary} disabled={isLoading} className="w-full">
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            "Generate Summary"
          )}
        </Button>
      </CardFooter>
    </>
  );
}
