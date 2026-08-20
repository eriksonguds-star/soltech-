import React from 'react';
import { CalculatorState } from '../types';
import { calculateSolarRoi } from '../utils/solarCalculator';
import {
  Calculator,
  Zap,
  DollarSign,
  TrendingUp,
  Leaf,
  ShieldAlert,
  Mic,
  ArrowRight,
  Battery,
  Building2,
  Sparkles,
  Info
} from 'lucide-react';

interface RoiCalculatorProps {
  calculatorState: CalculatorState;
  onUpdateCalculatorState: (updates: Partial<CalculatorState>) => void;
  onAskAIToAudit: (prompt: string) => void;
  onOpenProposalModal: () => void;
}

export const RoiCalculator: React.FC<RoiCalculatorProps> = ({
  calculatorState,
  onUpdateCalculatorState,
  onAskAIToAudit,
  onOpenProposalModal,
}) => {
  const results = calculateSolarRoi(calculatorState);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    }).format(val);
  };

  const handleVoiceAudit = () => {
    const prompt = `Please audit our ${calculatorState.facilityType} facility consuming ${calculatorState.monthlyConsumptionKwh.toLocaleString()} kWh/month with a ${calculatorState.peakDemandKw} kW peak demand and ${calculatorState.availableRoofSqFt.toLocaleString()} sq ft roof. What is our estimated turnkey cost, ITC tax savings, and payback period with Helios Gen-4 solar?`;
    onAskAIToAudit(prompt);
  };

  const facilityTypes = [
    'Heavy Manufacturing',
    'Cold Chain & Logistics',
    'Semiconductor Foundry',
    'Automotive Assembly',
    'Data Center & Cloud',
    'Food & Beverage Processing',
  ];

  return (
    <section id="calculator" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-96 bg-amber-500/5 blur-3xl rounded-full pointer-events-none"></div>

      <div className="text-center max-w-3xl mx-auto mb-16 relative">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono mb-4 uppercase tracking-wider">
          <Calculator className="w-3.5 h-3.5" />
          <span>Real-time Financial & Sizing Engine</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Industrial Solar & Storage ROI Simulator
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
          Adjust your industrial facility parameters below to instantly model system capacity (kWdc), federal IRA Section 48 tax credits, peak demand shaving, and 25-year financial returns.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative">
        {/* Left Side: Inputs & Sliders (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <h3 className="font-heading font-bold text-lg text-white flex items-center space-x-2">
              <Building2 className="w-5 h-5 text-amber-400" />
              <span>Facility Profile & Load Parameters</span>
            </h3>
            <span className="text-xs font-mono text-slate-400">Live Mathematical Model</span>
          </div>

          {/* Facility Type Selector */}
          <div>
            <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2">
              Facility Archetype:
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {facilityTypes.map((type) => (
                <button
                  key={type}
                  onClick={() => onUpdateCalculatorState({ facilityType: type })}
                  className={`p-2.5 rounded-xl text-xs font-semibold text-left transition-all border ${
                    calculatorState.facilityType === type
                      ? 'bg-amber-500/20 border-amber-500/60 text-amber-300 shadow-sm'
                      : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          {/* Monthly Consumption Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300 font-medium">Monthly Electricity Consumption:</span>
              <span className="font-mono font-bold text-amber-400 text-base">
                {calculatorState.monthlyConsumptionKwh.toLocaleString()} kWh/mo
              </span>
            </div>
            <input
              type="range"
              min="50000"
              max="2000000"
              step="25000"
              value={calculatorState.monthlyConsumptionKwh}
              onChange={(e) => onUpdateCalculatorState({ monthlyConsumptionKwh: Number(e.target.value) })}
              className="w-full accent-amber-500 h-2 bg-slate-950 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500">
              <span>50,000 kWh (Light Mfg)</span>
              <span>1,000,000 kWh</span>
              <span>2,000,000 kWh (Heavy Industrial)</span>
            </div>
          </div>

          {/* Peak Demand Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300 font-medium">Facility Peak Demand:</span>
              <span className="font-mono font-bold text-cyan-400 text-base">
                {calculatorState.peakDemandKw.toLocaleString()} kW Peak
              </span>
            </div>
            <input
              type="range"
              min="200"
              max="10000"
              step="100"
              value={calculatorState.peakDemandKw}
              onChange={(e) => onUpdateCalculatorState({ peakDemandKw: Number(e.target.value) })}
              className="w-full accent-cyan-500 h-2 bg-slate-950 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500">
              <span>200 kW</span>
              <span>5,000 kW</span>
              <span>10,000 kW (10 MW Substation)</span>
            </div>
          </div>

          {/* Grid Tariff Rate Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300 font-medium">Current Blended Utility Tariff:</span>
              <span className="font-mono font-bold text-emerald-400 text-base">
                ${calculatorState.gridTariffKwh.toFixed(2)} / kWh
              </span>
            </div>
            <input
              type="range"
              min="0.08"
              max="0.38"
              step="0.01"
              value={calculatorState.gridTariffKwh}
              onChange={(e) => onUpdateCalculatorState({ gridTariffKwh: Number(e.target.value) })}
              className="w-full accent-emerald-500 h-2 bg-slate-950 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500">
              <span>$0.08/kWh (Low Grid)</span>
              <span>$0.18/kWh (US Industrial Avg)</span>
              <span>$0.38/kWh (High Demand Hub)</span>
            </div>
          </div>

          {/* Available Flat Rooftop Area Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-300 font-medium">Available Roof / Ground Footprint:</span>
              <span className="font-mono font-bold text-slate-200 text-base">
                {calculatorState.availableRoofSqFt.toLocaleString()} sq ft
              </span>
            </div>
            <input
              type="range"
              min="20000"
              max="600000"
              step="10000"
              value={calculatorState.availableRoofSqFt}
              onChange={(e) => onUpdateCalculatorState({ availableRoofSqFt: Number(e.target.value) })}
              className="w-full accent-amber-500 h-2 bg-slate-950 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[11px] font-mono text-slate-500">
              <span>20,000 sq ft</span>
              <span>250,000 sq ft</span>
              <span>600,000+ sq ft (Mega Complex)</span>
            </div>
          </div>

          {/* Battery Storage Option Toggle */}
          <div className="pt-2 flex items-center justify-between p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
            <div className="flex items-center space-x-3">
              <Battery className="w-6 h-6 text-emerald-400" />
              <div>
                <span className="text-sm font-bold text-white block">Integrate TerraCell BESS Battery Storage</span>
                <span className="text-xs text-slate-400">Enables peak shaving & zero-second backup islanding</span>
              </div>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={calculatorState.includeBattery}
                onChange={(e) => onUpdateCalculatorState({ includeBattery: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
            </label>
          </div>
        </div>

        {/* Right Side: Financial & Engineering Outputs (5 cols) */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-900 to-slate-950 border border-amber-500/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div>
              <span className="text-xs font-mono text-amber-400 uppercase tracking-wider font-semibold">
                Preliminary Engineering Output
              </span>
              <h3 className="font-heading font-extrabold text-2xl text-white">
                Projected Sizing & ROI
              </h3>
            </div>
            <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>

          {/* Key Metric Highlights */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80">
              <span className="text-xs font-mono text-slate-400 block mb-1">RECOMMENDED ARRAY</span>
              <div className="font-heading font-extrabold text-2xl text-white">
                {(results.systemSizeKw / 1000).toFixed(2)} <span className="text-sm font-normal text-amber-400">MWdc</span>
              </div>
              <span className="text-[11px] text-slate-500 block mt-1">
                {results.panelCount.toLocaleString()} Helios Gen-4 Modules
              </span>
            </div>

            <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80">
              <span className="text-xs font-mono text-slate-400 block mb-1">ANNUAL UTILITY SAVINGS</span>
              <div className="font-heading font-extrabold text-2xl text-emerald-400">
                {formatCurrency(results.firstYearSavings)}
              </div>
              <span className="text-[11px] text-emerald-500/80 block mt-1">
                Direct energy + peak shaved
              </span>
            </div>

            <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80">
              <span className="text-xs font-mono text-slate-400 block mb-1">FEDERAL ITC (30% CREDIT)</span>
              <div className="font-heading font-extrabold text-xl text-amber-300">
                {formatCurrency(results.federalItcAmount)}
              </div>
              <span className="text-[11px] text-slate-500 block mt-1">
                IRA Section 48 Direct Credit
              </span>
            </div>

            <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800/80">
              <span className="text-xs font-mono text-slate-400 block mb-1">ESTIMATED PAYBACK</span>
              <div className="font-heading font-extrabold text-2xl text-cyan-400">
                {results.paybackYears} <span className="text-sm font-normal text-slate-300">Years</span>
              </div>
              <span className="text-[11px] text-cyan-500/80 block mt-1">
                Full capital recovery horizon
              </span>
            </div>
          </div>

          {/* 25-Year Cumulative Net Return */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950/40 to-slate-900 border border-emerald-500/30">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs font-mono text-emerald-300 uppercase tracking-wider">
                25-Year Net Financial Benefit
              </span>
              <span className="text-xs font-mono text-slate-400 font-semibold">After All Capex</span>
            </div>
            <div className="font-heading font-black text-3xl sm:text-4xl text-emerald-400">
              {formatCurrency(results.twentyFiveYearSavings)}
            </div>
            <div className="flex items-center space-x-2 mt-2 text-xs text-slate-400">
              <Leaf className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Offsets {results.co2OffsetTonsPerYear.toLocaleString()} tons CO₂/year ({results.equivalentTreesPlanted.toLocaleString()} trees/yr)</span>
            </div>
          </div>

          {/* Voice Agent Interaction Button directly from Calculator */}
          <div className="space-y-3 pt-2">
            <button
              id="calculator-voice-audit-btn"
              onClick={handleVoiceAudit}
              className="w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold p-4 rounded-2xl text-sm transition-all flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 active:scale-98"
            >
              <Mic className="w-5 h-5 fill-slate-950" />
              <span>Ask SolVoice to Audit this Configuration</span>
            </button>

            <button
              onClick={onOpenProposalModal}
              className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold p-3.5 rounded-2xl text-xs sm:text-sm border border-slate-700 transition-all flex items-center justify-center space-x-2"
            >
              <span>Download Detailed Engineering Sizing Report</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
