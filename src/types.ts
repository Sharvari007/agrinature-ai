export interface CropInfo {
  id: string;
  name: string;
  category: "Grain" | "Cash Crop" | "Horticulture" | "Pulse & Oilseed" | "Spices & Medicinal";
  scientificName: string;
  season: "Kharif" | "Rabi" | "Zaid" | "Year-round";
  states: string[];
  soilType: string;
  soilPh: string;
  temperature: string;
  rainfall: string;
  duration: string;
  waterRequirement: string;
  fertilizerSchedule: string;
  manureRecommendations: string[];
  irrigationMethods: string[];
  harvestingTime: string;
  yieldEstimation: string;
  pestsAndDiseases: Array<{ name: string; symptoms: string; treatment: string }>;
  preventionMethods: string[];
  storageMethods: string;
  marketDemand: "High" | "Medium" | "Moderate" | "Export-oriented";
  imageUrl: string;
}

export interface SoilParams {
  ph: number;
  nitrogen: number;
  phosphorus: number;
  potassium: number;
  moisture: number;
  organicCarbon: number;
  ec: number;
}

export interface SoilAnalysisResult {
  healthScore: number;
  status: string;
  analysis: string;
  recommendations: Array<{
    title: string;
    description: string;
    type: "organic" | "chemical";
  }>;
  suitableCrops: Array<{
    name: string;
    suitability: string;
    yieldEst: string;
    duration: string;
  }>;
  isSimulated?: boolean;
}

export interface WeatherData {
  current: {
    temp: number;
    cond: string;
    humidity: number;
    wind: number;
    rainProb: number;
  };
  forecast: Array<{
    day: string;
    temp: number;
    cond: string;
    rainProb: number;
  }>;
  recommendations: string[];
}

export interface MandiPrice {
  id: number;
  crop: string;
  market: string;
  state: string;
  minPrice: number;
  maxPrice: number;
  avgPrice: number;
  change: string;
}

export interface GovScheme {
  id: string;
  name: string;
  sponsor: "Central" | "State" | "Joint";
  description: string;
  benefits: string;
  eligibility: string[];
  applicationProcess: string;
  link: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  content: string;
  timestamp: Date;
}
