'use client';

import { useState, useEffect, useMemo } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { getGpaPrediction } from '@/app/actions';
import { Loader2, AlertTriangle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { User as MockUser } from '@/lib/mock-data';
import { Badge } from '@/components/ui/badge';

export default function PredictedScore({ userData }: { userData: MockUser | null }) {
  const [prediction, setPrediction] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const subjectsToFocus = useMemo(() => {
    if (!userData?.marks) {
      return [];
    }
    // Sort subjects by total marks in ascending order and take the top 3
    return [...userData.marks]
      .sort((a, b) => a.total - b.total)
      .slice(0, 3);
  }, [userData]);

  useEffect(() => {
    if (userData) {
      const fetchPrediction = async () => {
        setIsLoading(true);
        setError(null);
        
        // Calculate average internal marks
        const totalMarks = userData.marks?.reduce((acc, mark) => acc + mark.total, 0) || 0;
        const averageInternalMarks = userData.marks ? totalMarks / userData.marks.length : 40;

        const input = {
          attendance: userData.attendance || 85,
          previousGpa: userData.previousSemesterGpa || 8.0,
          internalMarks: averageInternalMarks,
          studyHours: 15, // Using a fixed average for simplicity
        };

        const result = await getGpaPrediction(input);
        if ('error' in result) {
          setError(result.error);
        } else {
          setPrediction(result.predicted_gpa);
        }
        setIsLoading(false);
      };

      fetchPrediction();
    } else {
        setIsLoading(false);
        setError("Student data not found to make a prediction.");
    }
  }, [userData]);

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>GPA Predictor</CardTitle>
        <CardDescription>
          Based on your current academic record, here is your predicted end-of-semester GPA.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex items-center justify-center text-center h-48">
        {isLoading ? (
          <Loader2 className="h-16 w-16 animate-spin text-primary" />
        ) : error ? (
           <Alert variant="destructive">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
        ) : prediction ? (
          <div>
            <p className="text-muted-foreground">Predicted Final GPA</p>
            <p className="text-7xl font-bold text-primary">{prediction}</p>
          </div>
        ) : (
          <p className="text-2xl text-muted-foreground">Could not calculate prediction.</p>
        )}
      </CardContent>
      {subjectsToFocus.length > 0 && !isLoading && !error && (
        <CardFooter className="flex-col items-start border-t pt-6">
          <h3 className="text-lg font-semibold mb-2">Subjects to Focus On</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Concentrating on these subjects could improve your GPA the most.
          </p>
          <div className="flex flex-wrap gap-2">
            {subjectsToFocus.map((subject) => (
              <Badge key={subject.subject} variant="destructive">
                {subject.subject}
              </Badge>
            ))}
          </div>
        </CardFooter>
      )}
    </Card>
  );
}
