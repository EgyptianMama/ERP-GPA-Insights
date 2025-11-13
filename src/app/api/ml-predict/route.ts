import {NextRequest, NextResponse} from 'next/server';

// Simulate network delay and model processing time
const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { attendance, internalMarks, previousGpa, studyHours } = body;

    // Basic validation
    if (
      typeof attendance !== 'number' ||
      typeof internalMarks !== 'number' ||
      typeof previousGpa !== 'number' ||
      typeof studyHours !== 'number'
    ) {
      return NextResponse.json({ error: 'Invalid input data' }, { status: 400 });
    }

    // Simulate ML model prediction with a weighted formula
    // These weights would be learned by a real model
    let predictedGpa = 
      previousGpa * 0.4 +           // 40% weight on past performance
      (internalMarks / 50) * 2.5 +  // Internal marks scaled to 2.5 GPA points
      (attendance / 100) * 1.5 +    // Attendance scaled to 1.5 GPA points
      (studyHours / 40) * 2.0;      // Study hours scaled to 2.0 GPA points

    // Clamp the result to a valid GPA range (e.g., 0 to 10)
    predictedGpa = Math.min(Math.max(predictedGpa, 0), 10);
    
    // Add a delay to mimic a real model's processing time
    await sleep(1500);

    return NextResponse.json({ predicted_gpa: predictedGpa.toFixed(2) });

  } catch (error) {
    return NextResponse.json({ error: 'An unexpected error occurred' }, { status: 500 });
  }
}
