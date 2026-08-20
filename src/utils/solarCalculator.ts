import { CalculatorState, SolarCalculationResults } from '../types';

export function calculateSolarRoi(state: CalculatorState): SolarCalculationResults {
  const {
    monthlyConsumptionKwh,
    peakDemandKw,
    gridTariffKwh,
    availableRoofSqFt,
    includeBattery,
    batteryCapacityHours,
    sunHoursPerDay,
  } = state;

  const annualConsumptionKwh = monthlyConsumptionKwh * 12;

  // Sizing: Roof constraint vs energy consumption constraint
  // Standard Helios Gen-4 720W panel: ~28 sq ft per 720W module (approx 25.7 W/sq ft)
  const maxKwByRoof = Math.floor((availableRoofSqFt * 22) / 1000);
  
  // Target kW to offset ~85% of annual consumption:
  // annual kWh / (sunHours * 365 * 0.82 system derate factor * 1.15 bifacial gain)
  const targetKwForConsumption = Math.round(
    (annualConsumptionKwh * 0.85) / (sunHoursPerDay * 365 * 0.82 * 1.15)
  );

  // System size is the minimum of roof capacity or target requirement, with a realistic floor
  const systemSizeKw = Math.max(100, Math.min(maxKwByRoof, targetKwForConsumption));
  const panelCount = Math.ceil((systemSizeKw * 1000) / 720);

  // Annual Generation with 15% bifacial albedo gain
  const annualGenerationKwh = Math.round(
    systemSizeKw * sunHoursPerDay * 365 * 0.82 * 1.15
  );

  const solarCoveragePercent = Math.min(
    100,
    Math.round((annualGenerationKwh / annualConsumptionKwh) * 100)
  );

  // Battery sizing: Peak shaving capacity based on peak demand and hours
  const batteryCapacityKwh = includeBattery
    ? Math.round(peakDemandKw * batteryCapacityHours * 0.8)
    : 0;

  // Turnkey EPC Cost: ~$1.05/Watt for solar + ~$350/kWh for utility-scale LFP BESS
  const solarCost = systemSizeKw * 1050;
  const batteryCost = includeBattery ? batteryCapacityKwh * 350 : 0;
  const estimatedTurnkeyCost = solarCost + batteryCost;

  // Federal IRA 30% Investment Tax Credit (ITC)
  const federalItcAmount = Math.round(estimatedTurnkeyCost * 0.30);
  const netInvestmentCost = estimatedTurnkeyCost - federalItcAmount;

  // Annual Savings: Direct energy savings + peak demand charge suppression
  const energyKwhSaved = Math.min(annualConsumptionKwh, annualGenerationKwh);
  const directEnergySavings = energyKwhSaved * gridTariffKwh;

  // Demand charge savings: Industrial tariffs often charge $15-$25/kW monthly for peak demand
  const demandChargeRatePerKwMonth = 18;
  const peakShavedKw = includeBattery
    ? Math.min(peakDemandKw * 0.45, systemSizeKw * 0.4)
    : systemSizeKw * 0.2;
  const annualDemandSavings = peakShavedKw * demandChargeRatePerKwMonth * 12;

  const firstYearSavings = Math.round(directEnergySavings + annualDemandSavings);

  // 25-Year cumulative savings with 2.5% annual utility inflation & 0.4% panel degradation
  let cumulativeSavings = 0;
  for (let year = 1; year <= 25; year++) {
    const tariffMultiplier = Math.pow(1.025, year - 1);
    const degradationMultiplier = Math.pow(0.996, year - 1);
    const yearSaving =
      directEnergySavings * tariffMultiplier * degradationMultiplier +
      annualDemandSavings * tariffMultiplier;
    cumulativeSavings += yearSaving;
  }
  const twentyFiveYearSavings = Math.round(cumulativeSavings - netInvestmentCost);

  // Payback years
  const paybackYears = Number((netInvestmentCost / Math.max(1, firstYearSavings)).toFixed(1));

  // CO2 Offset: 0.85 lbs CO2 per kWh grid average (approx 0.000385 metric tons / kWh)
  const co2OffsetTonsPerYear = Math.round(annualGenerationKwh * 0.000385);
  const equivalentTreesPlanted = Math.round(co2OffsetTonsPerYear * 16.5);

  return {
    systemSizeKw,
    panelCount,
    annualGenerationKwh,
    solarCoveragePercent,
    batteryCapacityKwh,
    estimatedTurnkeyCost,
    federalItcAmount,
    netInvestmentCost,
    firstYearSavings,
    twentyFiveYearSavings,
    paybackYears,
    co2OffsetTonsPerYear,
    equivalentTreesPlanted,
  };
}
