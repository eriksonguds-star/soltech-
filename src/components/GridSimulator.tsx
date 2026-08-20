import React, { useState, useEffect } from 'react';
import { Activity, Sun, Battery, Building2, Zap, ArrowRight, ShieldCheck, RefreshCw } from 'lucide-react';

export const GridSimulator: React.FC = () => {
  const [selectedHour, setSelectedHour] = useState<number>(13); // 1:00 PM default
  const [autoPlay, setAutoPlay] = useState<boolean>(true);

  useEffect(() => {
    if (!autoPlay) return;
    const timer = setInterval(() => {
      setSelectedHour((prev) => (prev + 1) % 24);
    }, 2000);
    return () => clearInterval(timer);
  }, [autoPlay]);

  // Hourly curves computation
  const getHourlyData = (hour: number) => {
    // Factory load: Base 1.8 MW at night, 3.4 MW during working day (8am-6pm)
    let factoryLoadMw = 1.8;
    if (hour >= 7 && hour <= 18) {
      factoryLoadMw = 3.2 + Math.sin(((hour - 7) / 11) * Math.PI) * 0.9;
    } else if (hour > 18 && hour < 22) {
      factoryLoadMw = 2.4;
    }

    // Solar generation: Bell curve between 6am and 7pm peaking at 12:30pm (4.5 MW)
    let solarGenerationMw = 0;
    if (hour >= 6 && hour <= 19) {
      const normalized = (hour - 6) / 13;
      solarGenerationMw = Math.sin(normalized * Math.PI) * 4.6;
    }

    // Battery operation:
    // Charge during peak solar surplus (10am - 3pm)
    // Discharge during high tariff utility peak (4pm - 9pm)
    let batteryPowerMw = 0; // positive = discharging to factory, negative = charging
    let batteryStateOfCharge = 65;

    if (hour >= 10 && hour <= 15 && solarGenerationMw > factoryLoadMw) {
      batteryPowerMw = -(solarGenerationMw - factoryLoadMw) * 0.75; // charging
      batteryStateOfCharge = Math.min(98, 65 + (hour - 10) * 6);
    } else if (hour >= 16 && hour <= 21) {
      batteryPowerMw = Math.min(2.0, factoryLoadMw * 0.7); // discharging to shave peak
      batteryStateOfCharge = Math.max(25, 95 - (hour - 16) * 12);
    } else {
      batteryStateOfCharge = 60;
    }

    // Net Grid Import/Export
    const netGridMw = Math.max(0, factoryLoadMw - solarGenerationMw - (batteryPowerMw > 0 ? batteryPowerMw : 0));
    const gridExportMw = Math.max(0, solarGenerationMw - factoryLoadMw - (batteryPowerMw < 0 ? Math.abs(batteryPowerMw) : 0));

    // Avoided peak charge calculation
    const avoidedPeakCost = Math.round(Math.max(0, factoryLoadMw - netGridMw) * 220);

    return {
      hour,
      timeLabel: `${hour.toString().padStart(2, '0')}:00`,
      factoryLoadMw: Number(factoryLoadMw.toFixed(2)),
      solarGenerationMw: Number(solarGenerationMw.toFixed(2)),
      batteryPowerMw: Number(batteryPowerMw.toFixed(2)),
      batteryStateOfCharge: Math.round(batteryStateOfCharge),
      netGridMw: Number(netGridMw.toFixed(2)),
      gridExportMw: Number(gridExportMw.toFixed(2)),
      avoidedPeakCost,
    };
  };

  const current = getHourlyData(selectedHour);

  // Generate 24 hours of data for visual graph
  const fullDay = Array.from({ length: 24 }, (_, i) => getHourlyData(i));

  return (
    <section id="telemetry" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
      <div className="text-center max-w-3xl mx-auto mb-16">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono mb-4 uppercase tracking-wider">
          <Activity className="w-3.5 h-3.5" />
          <span>SolGrid OS 24-Hour Telemetry</span>
        </div>
        <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
          Live Industrial Microgrid Load Shaving
        </h2>
        <p className="mt-4 text-base sm:text-lg text-slate-400 leading-relaxed">
          See how SolGrid OS dynamically arbitrates solar photovoltaics, TerraCell BESS battery reserves, and factory demand to flatten utility grid demand spikes.
        </p>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-8">
        {/* Top Controls & Time Scrubber */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div className="flex items-center space-x-3">
            <div className="px-4 py-2 rounded-2xl bg-slate-950 border border-slate-800 text-amber-400 font-mono font-bold text-xl">
              {current.timeLabel}
            </div>
            <div>
              <span className="text-xs font-mono text-slate-400 block">SIMULATION TIME:</span>
              <span className="text-sm font-semibold text-white">
                {selectedHour >= 6 && selectedHour <= 18 ? '☀️ Daytime Solar Generation Window' : '🌙 Night Base Load / Off-Peak'}
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={() => setAutoPlay(!autoPlay)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border flex items-center space-x-1.5 transition-colors ${
                autoPlay
                  ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                  : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${autoPlay ? 'animate-spin' : ''}`} />
              <span>{autoPlay ? 'Auto-Cycle Active' : 'Paused (Scrub manual)'}</span>
            </button>
          </div>
        </div>

        {/* Time Slider */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>00:00 (Midnight)</span>
            <span>06:00 (Sunrise)</span>
            <span className="text-amber-400 font-bold">12:00 (Solar Peak)</span>
            <span className="text-rose-400 font-bold">18:00 (Tariff Peak)</span>
            <span>23:00 (Night)</span>
          </div>
          <input
            type="range"
            min="0"
            max="23"
            step="1"
            value={selectedHour}
            onChange={(e) => {
              setSelectedHour(Number(e.target.value));
              setAutoPlay(false);
            }}
            className="w-full accent-amber-500 h-2.5 bg-slate-950 rounded-lg cursor-pointer"
          />
        </div>

        {/* Telemetry Meters for Current Hour */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {/* Solar Generation */}
          <div className="bg-slate-950/80 rounded-2xl p-4 border border-amber-500/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400">SOLAR ARRAY</span>
              <Sun className="w-4 h-4 text-amber-400" />
            </div>
            <div className="font-heading font-black text-2xl text-amber-400">
              {current.solarGenerationMw} <span className="text-sm font-normal text-slate-400">MW</span>
            </div>
            <span className="text-[11px] text-slate-500 block mt-1">Helios Gen-4 TOPCon</span>
          </div>

          {/* Factory Demand */}
          <div className="bg-slate-950/80 rounded-2xl p-4 border border-slate-800">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400">FACTORY LOAD</span>
              <Building2 className="w-4 h-4 text-slate-300" />
            </div>
            <div className="font-heading font-black text-2xl text-white">
              {current.factoryLoadMw} <span className="text-sm font-normal text-slate-400">MW</span>
            </div>
            <span className="text-[11px] text-slate-500 block mt-1">Active Heavy Machinery</span>
          </div>

          {/* Battery Status */}
          <div className="bg-slate-950/80 rounded-2xl p-4 border border-emerald-500/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400">TERRACELL BESS</span>
              <Battery className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="font-heading font-black text-2xl text-emerald-400">
              {current.batteryPowerMw > 0
                ? `+${current.batteryPowerMw} MW`
                : current.batteryPowerMw < 0
                ? `${current.batteryPowerMw} MW`
                : 'Standby'}
            </div>
            <span className="text-[11px] text-emerald-500/80 block mt-1">
              SoC: {current.batteryStateOfCharge}% Charged
            </span>
          </div>

          {/* Net Utility Grid Import */}
          <div className="bg-slate-950/80 rounded-2xl p-4 border border-cyan-500/20">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400">GRID IMPORT</span>
              <Zap className="w-4 h-4 text-cyan-400" />
            </div>
            <div className="font-heading font-black text-2xl text-cyan-400">
              {current.netGridMw} <span className="text-sm font-normal text-slate-400">MW</span>
            </div>
            <span className="text-[11px] text-emerald-400 block mt-1">
              Shaved: -{(current.factoryLoadMw - current.netGridMw).toFixed(1)} MW
            </span>
          </div>
        </div>

        {/* 24-Hour Dispatch Graphic Visualizer */}
        <div className="bg-slate-950 rounded-2xl p-6 border border-slate-800">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-heading font-bold text-sm text-white">24-Hour Power Dispatch & Peak Shaving Curve</h4>
            <div className="flex items-center space-x-4 text-xs">
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                <span className="text-slate-400">Solar (MW)</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-slate-300"></span>
                <span className="text-slate-400">Factory Load</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                <span className="text-slate-400">Battery Dispatch</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400"></span>
                <span className="text-slate-400">Net Grid Draw</span>
              </div>
            </div>
          </div>

          {/* Bar Chart 24 Columns */}
          <div className="h-44 flex items-end justify-between gap-1 pt-4 border-b border-slate-800 relative">
            {fullDay.map((d) => {
              const isSelected = d.hour === selectedHour;
              const maxScale = 5.0; // 5 MW max
              const solarHeight = (d.solarGenerationMw / maxScale) * 100;
              const factoryHeight = (d.factoryLoadMw / maxScale) * 100;
              const gridHeight = (d.netGridMw / maxScale) * 100;

              return (
                <div
                  key={d.hour}
                  onClick={() => {
                    setSelectedHour(d.hour);
                    setAutoPlay(false);
                  }}
                  className={`flex-1 flex flex-col justify-end items-center h-full relative cursor-pointer group rounded-t transition-all ${
                    isSelected ? 'bg-amber-500/10' : 'hover:bg-slate-900'
                  }`}
                >
                  {/* Indicator line on selected */}
                  {isSelected && (
                    <div className="absolute -top-3 w-1.5 h-1.5 rounded-full bg-amber-400 animate-ping"></div>
                  )}

                  <div className="w-full flex items-end justify-center space-x-0.5 px-0.5">
                    {/* Solar Bar */}
                    <div
                      style={{ height: `${solarHeight}%` }}
                      className="w-1.5 sm:w-2 bg-amber-400/80 group-hover:bg-amber-400 rounded-t transition-all"
                    ></div>
                    {/* Factory Bar */}
                    <div
                      style={{ height: `${factoryHeight}%` }}
                      className="w-1.5 sm:w-2 bg-slate-600 group-hover:bg-slate-400 rounded-t transition-all"
                    ></div>
                    {/* Net Grid Bar */}
                    <div
                      style={{ height: `${gridHeight}%` }}
                      className="w-1.5 sm:w-2 bg-cyan-500/80 group-hover:bg-cyan-400 rounded-t transition-all"
                    ></div>
                  </div>

                  <span className="text-[9px] font-mono text-slate-500 mt-1 block">
                    {d.hour % 3 === 0 ? d.hour : ''}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
