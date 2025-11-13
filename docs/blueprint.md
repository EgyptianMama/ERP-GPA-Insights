# **App Name**: GPA Insights

## Core Features:

- Input Collection: Collect user inputs (attendance, internal marks, previous GPA, study hours) through a dashboard-style interface.
- Data Submission: Submit the collected data to the backend via a POST request.
- GPA Prediction: Send data to the Flask microservice for GPA prediction and display the predicted GPA in a styled result box.
- API Gateway: Expose /predict and /status REST endpoints using Node.js + Express to forward requests and check server status.
- ML Model Hosting: Host a trained ML model (e.g., RandomForestRegressor) using Flask to predict GPA based on received data.
- End-to-End Data Flow: Implement a seamless data flow from React frontend to Node.js backend to Flask ML microservice and back.

## Style Guidelines:

- Primary color: Deep indigo (#3F51B5) to convey intellect and focus.
- Background color: Light gray (#ECEFF1), a desaturated hue of the primary color, for a calm study-like environment.
- Accent color: Vibrant violet (#BA68C8), an analogous hue of the primary, for key actions and important results.
- Body and headline font: 'Inter' (sans-serif) for a modern and neutral look.
- Dashboard layout with clear sections for input, prediction, and status.
- Subtle loading animations when fetching prediction results.