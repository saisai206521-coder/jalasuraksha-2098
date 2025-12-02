/**
 * @fileOverview This file contains the Zod schemas and TypeScript types for the AI flows.
 * By centralizing them here, we avoid issues with "use server" directives in the flow files.
 */
import {z} from 'genkit';

// Schemas for jalaSurakshaAssistant flow
export const JalaSurakshaAssistantInputSchema = z.object({
  query: z.string().describe("The user's question or message to the assistant."),
});
export type JalaSurakshaAssistantInput = z.infer<
  typeof JalaSurakshaAssistantInputSchema
>;

export const JalaSurakshaAssistantOutputSchema = z.object({
  response: z.string().describe("The assistant's helpful and friendly reply."),
});
export type JalaSurakshaAssistantOutput = z.infer<
  typeof JalaSurakshaAssistantOutputSchema
>;


// Schemas for prioritizeLeakageRepairs flow
export const PrioritizeLeakageRepairsInputSchema = z.object({
  leakageReports: z
    .array(
      z.object({
        location: z.string().describe('The location of the leakage.'),
        affectedPopulation: z
          .number()
          .describe('The number of people affected by the leakage.'),
        waterLossRate: z
          .string()
          .describe('The estimated water loss rate (e.g., liters per hour).'),
        potentialWaterQualityImpact: z
          .string()
          .describe(
            'A description of the potential impact on water quality due to the leakage.'
          ),
        gpsCoordinates: z
          .string()
          .describe('GPS coordinates of the leakage location.'),
      })
    )
    .describe('A list of leakage reports to prioritize.'),
});
export type PrioritizeLeakageRepairsInput = z.infer<
  typeof PrioritizeLeakageRepairsInputSchema
>;

export const PrioritizeLeakageRepairsOutputSchema = z.object({
  prioritizedRepairs: z
    .array(
      z.object({
        location: z.string().describe('The location of the leakage.'),
        priority: z
          .string()
          .describe(
            'The priority level for repairing the leakage (e.g., High, Medium, Low).'
          ),
        rationale: z
          .string()
          .describe(
            'The rationale for the assigned priority, considering affected population, water loss rate, and potential water quality impact.'
          ),
      })
    )
    .describe('A list of prioritized leakage repairs with rationales.'),
});
export type PrioritizeLeakageRepairsOutput = z.infer<
  typeof PrioritizeLeakageRepairsOutputSchema
>;


// Schemas for analyzeWaterQualityIssue flow
export const WaterQualityIssueAnalysisInputSchema = z.object({
  historicalData: z
    .string()
    .describe(
      'Historical water quality data, including pH, turbidity, chlorine, TDS, etc.'
    ),
  externalFactors: z
    .string()
    .describe(
      'Information about external factors that could affect water quality, such as rainfall, nearby industrial activity, etc.'
    ),
  recentAnomalies: z.string().describe('Description of recent anomalies in water quality.'),
});
export type WaterQualityIssueAnalysisInput = z.infer<
  typeof WaterQualityIssueAnalysisInputSchema
>;

export const WaterQualityIssueAnalysisOutputSchema = z.object({
  potentialCauses: z
    .string()
    .describe(
      'A list of potential causes for the water quality fluctuations, based on the historical data, external factors, and recent anomalies.'
    ),
  suggestedActions: z
    .string()
    .describe(
      'Suggested actions to address the potential causes and restore water quality.'
    ),
});
export type WaterQualityIssueAnalysisOutput = z.infer<
  typeof WaterQualityIssueAnalysisOutputSchema
>;

// Schemas for locateImage flow
export const LocateImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      "A photo of a location, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type LocateImageInput = z.infer<typeof LocateImageInputSchema>;

export const LocateImageOutputSchema = z.object({
  locationName: z.string().describe('The name of the location identified in the image (e.g., "Eiffel Tower, Paris, France").'),
  latitude: z.number().describe('The latitude of the identified location.'),
  longitude: z.number().describe('The longitude of the identified location.'),
});
export type LocateImageOutput = z.infer<typeof LocateImageOutputSchema>;

// Schemas for predictWaterLevel flow
export const PredictWaterLevelInputSchema = z.object({
  currentLevelPercentage: z.number().describe('The current water level in the tank as a percentage (0-100).'),
  pumpRuntimeSeconds: z.number().describe('The duration of the pump session in seconds.'),
  pumpDischargeRateLPM: z.number().describe('The discharge rate of the pump in Liters Per Minute.'),
  tankBaseAreaSqM: z.number().describe('The base area of the tank in square meters.'),
  tankHeightM: z.number().describe('The total height of the tank in meters.'),
});
export type PredictWaterLevelInput = z.infer<
  typeof PredictWaterLevelInputSchema
>;

export const PredictWaterLevelOutputSchema = z.object({
    predictedLevelPercentage: z.number().describe('The predicted new water level in the tank as a percentage (0-100), rounded to the nearest integer.'),
    waterAddedLiters: z.number().describe('The total volume of water added during the pump session in liters.'),
    timeToFillMinutes: z.number().optional().describe('The estimated time in minutes to fill the tank to 100% from the new predicted level. Not present if the tank is full.'),
});
export type PredictWaterLevelOutput = z.infer<
  typeof PredictWaterLevelOutputSchema
>;
