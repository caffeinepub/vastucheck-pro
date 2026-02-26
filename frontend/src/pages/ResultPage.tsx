import { useEffect } from 'react';
import { useRouter } from '@tanstack/react-router';
import { useQueryClient } from '@tanstack/react-query';
import { ArrowLeft, RefreshCw, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import VastuScoreDisplay from '@/components/VastuScoreDisplay';
import FieldBreakdown from '@/components/FieldBreakdown';
import LeadCaptureForm from '@/components/LeadCaptureForm';
import type { EvaluationResult } from '../backend';

export default function ResultPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const result = queryClient.getQueryData<EvaluationResult>(['vastuResult']);

  useEffect(() => {
    if (!result) {
      router.navigate({ to: '/vastu-form' });
    }
  }, [result, router]);

  if (!result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground">Loading your results...</p>
        </div>
      </div>
    );
  }

  const score = Number(result.totalScore);

  return (
    <div className="min-h-screen bg-background mandala-bg py-10">
      <div className="container mx-auto px-4 max-w-3xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 animate-fade-in">
          <Button
            variant="ghost"
            onClick={() => router.navigate({ to: '/vastu-form' })}
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Form
          </Button>
          <Button
            variant="outline"
            onClick={() => router.navigate({ to: '/vastu-form' })}
            className="flex items-center gap-2 border-primary/30 text-primary hover:bg-primary/5"
          >
            <RefreshCw className="w-4 h-4" />
            Re-analyse
          </Button>
        </div>

        {/* Page Title */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-4">
            <Compass className="w-4 h-4" />
            <span>Vastu Analysis Complete</span>
          </div>
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
            Your Vastu Report
          </h1>
          <p className="text-muted-foreground">
            Based on 9 key Vastu parameters of your property
          </p>
        </div>

        {/* Score Display */}
        <div className="mb-8 animate-scale-in">
          <VastuScoreDisplay score={score} status={result.status} />
        </div>

        {/* Field Breakdown */}
        <Card className="mb-8 border-border card-glow animate-fade-in">
          <CardHeader className="pb-4">
            <CardTitle className="font-serif text-xl flex items-center gap-2">
              <Compass className="w-5 h-5 text-primary" />
              Detailed Vastu Analysis
            </CardTitle>
            <p className="text-muted-foreground text-sm">
              Click "View tip" on any neutral or negative field to see correction suggestions.
            </p>
          </CardHeader>
          <CardContent>
            <FieldBreakdown results={result.results} />
          </CardContent>
        </Card>

        {/* Key Recommendations */}
        {result.results.some((r) => r.evaluation === 'Negative') && (
          <Card className="mb-8 border-destructive/20 bg-red-50/30 dark:bg-red-950/10 card-glow animate-fade-in">
            <CardHeader className="pb-3">
              <CardTitle className="font-serif text-lg text-destructive flex items-center gap-2">
                🚨 Priority Corrections Needed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {result.results
                  .filter((r) => r.evaluation === 'Negative')
                  .map((r) => (
                    <li key={r.field} className="flex items-start gap-2 text-sm">
                      <span className="text-destructive font-bold mt-0.5">•</span>
                      <span>
                        <span className="font-semibold text-foreground">{r.field}</span>
                        <span className="text-muted-foreground"> — {r.value} direction is inauspicious. Immediate Vastu correction is recommended.</span>
                      </span>
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* General Tips */}
        <Card className="mb-8 border-primary/20 bg-primary/5 card-glow animate-fade-in">
          <CardHeader className="pb-3">
            <CardTitle className="font-serif text-lg text-primary flex items-center gap-2">
              ✨ General Vastu Enhancement Tips
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold mt-0.5">•</span>
                Keep the North-East corner of your property clean, open, and clutter-free.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold mt-0.5">•</span>
                Ensure proper natural light and ventilation throughout the property.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold mt-0.5">•</span>
                Place a Tulsi plant in the North-East or East direction for positive energy.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold mt-0.5">•</span>
                Use light, warm colors (cream, ivory, light yellow) for walls to enhance positive energy.
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary font-bold mt-0.5">•</span>
                Keep the main entrance well-lit, clean, and welcoming at all times.
              </li>
            </ul>
          </CardContent>
        </Card>

        {/* Lead Capture */}
        <div className="animate-fade-in">
          <LeadCaptureForm />
        </div>
      </div>
    </div>
  );
}
