
"use server";

export type PredictionInput = {
  attendance: number;
  internalMarks: number;
  previousGpa: number;
  studyHours: number;
};

export async function checkApiStatus(): Promise<{ status: string; message: string; timestamp: string } | { error: string }> {
    try {
        const response = await fetch(getApiUrl('/api/status'), { cache: 'no-store' });
        if (!response.ok) {
            return { error: 'API status check failed.' };
        }
        return await response.json();
    } catch (error) {
        console.error("API status check error:", error);
        return { error: 'Could not connect to the API.' };
    }
}

export async function getGpaPrediction(input: PredictionInput): Promise<{ predicted_gpa: string } | { error: string }> {
  try {
    const response = await fetch(getApiUrl('/api/ml-predict'), {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(input),
      cache: 'no-store'
    });

    if (!response.ok) {
      const errorBody = await response.json();
      return { error: errorBody.error || 'Prediction API request failed.' };
    }

    return await response.json();
  } catch (error) {
    console.error("Prediction API error:", error);
    return { error: 'Could not connect to the prediction service.' };
  }
}

const getApiUrl = (path: string) => {
  const baseUrl = process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : 'http://localhost:9002';
  return `${baseUrl}${path}`;
}
