export interface VoiceMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  action?: string;
  dataCard?: {
    title: string;
    metrics?: { label: string; value: string }[];
    summary?: string;
    type?: 'roi' | 'product' | 'service' | 'package';
  };
}

export type VoiceState = 'idle' | 'listening' | 'processing' | 'speaking' | 'error';

export interface CalculatorState {
  facilityType: string;
  monthlyConsumptionKwh: number;
  peakDemandKw: number;
  gridTariffKwh: number;
  availableRoofSqFt: number;
  includeBattery: boolean;
  batteryCapacityHours: number;
  sunHoursPerDay: number;
}

export interface SolarCalculationResults {
  systemSizeKw: number;
  panelCount: number;
  annualGenerationKwh: number;
  solarCoveragePercent: number;
  batteryCapacityKwh: number;
  estimatedTurnkeyCost: number;
  federalItcAmount: number;
  netInvestmentCost: number;
  firstYearSavings: number;
  twentyFiveYearSavings: number;
  paybackYears: number;
  co2OffsetTonsPerYear: number;
  equivalentTreesPlanted: number;
}

export interface ServiceItem {
  number: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  suggestedPrompt: string;
}

export interface SolarPackageTier {
  capacity: string;
  kwRating: number;
  type: 'Grid-Tied' | 'Hybrid' | 'Off-Grid';
  bestFor: string;
  monthlySavingsEstimate: string;
  recommendedRoofArea: string;
  keyComponents: string[];
}

export interface HowSolarWorksStep {
  stepNumber: string;
  title: string;
  subtitle: string;
  description: string;
  keyFact: string;
}

export interface SolarBenefitItem {
  category: 'Cost Savings' | 'Environmental Impact' | 'Energy Independence' | 'Property Value';
  title: string;
  points: string[];
}

export interface SolarChallengeItem {
  title: string;
  problem: string;
  soltechSolution: string;
}
