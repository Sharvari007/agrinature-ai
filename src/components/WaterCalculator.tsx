import React, { useState } from "react";
import { CROPS_DATABASE } from "../data/crops";
import { Droplets, Calendar, Sparkles, Scale, Info, HelpCircle } from "lucide-react";

export default function WaterCalculator() {
  const [selectedCropId, setSelectedCropId] = useState(CROPS_DATABASE[0].id);
  const [soilType, setSoilType] = useState("Loamy");
  const [farmSize, setFarmSize] = useState(1.5); // Acres
  const [growthStage, setGrowthStage] = useState("Vegetative");
  const [weatherCondition, setWeatherCondition] = useState("Partly Cloudy");
  const [temperature, setTemperature] = useState(30); // °C

  const crops = CROPS_DATABASE;
  const soils = ["Sandy", "Loamy", "Clayey", "Laterite"];
  const stages = ["Germination/Seedling", "Vegetative", "Flowering/Fruiting", "Maturity/Harvesting"];
  const weatherOptions = ["Sunny / Hot", "Partly Cloudy", "Overcast / Cool", "Raining"];

  // Perform dynamic agricultural water math calculation
  const calculateIrrigation = () => {
    const crop = crops.find((c) => c.id === selectedCropId) || crops[0];
    
    // Base rate per acre based on crop category
    let baseLitersPerAcrePerDay = 8000; // default
    if (crop.category === "Grain") baseLitersPerAcrePerDay = 12000;
    else if (crop.category === "Cash Crop") baseLitersPerAcrePerDay = 18000;
    else if (crop.category === "Horticulture") {
      if (crop.id === "banana") baseLitersPerAcrePerDay = 22000;
      else if (crop.id === "coconut") baseLitersPerAcrePerDay = 15000;
      else baseLitersPerAcrePerDay = 10000;
    } else if (crop.category === "Pulse & Oilseed") baseLitersPerAcrePerDay = 7000;

    // Soil multipliers (Clay retains, Sandy drains fast)
    let soilFactor = 1.0;
    if (soilType === "Sandy") soilFactor = 1.25; // needs more frequent, slightly more total
    else if (soilType === "Clayey") soilFactor = 0.85; // holds water, needs less total volume
    else if (soilType === "Laterite") soilFactor = 1.1;

    // Stage factors (Flowering/Fruiting has peak transpirational demand)
    let stageFactor = 1.0;
    if (growthStage === "Germination/Seedling") stageFactor = 0.6;
    if (growthStage === "Flowering/Fruiting") stageFactor = 1.35;
    if (growthStage === "Maturity/Harvesting") stageFactor = 0.45;

    // Weather factors
    let weatherFactor = 1.0;
    if (weatherCondition === "Sunny / Hot") weatherFactor = 1.3;
    if (weatherCondition === "Overcast / Cool") weatherFactor = 0.8;
    if (weatherCondition === "Raining") weatherFactor = 0.0; // rain supplies it!

    // Temp factors (above 30 degrees adds evapotranspiration demand)
    let tempFactor = 1.0;
    if (temperature > 30) {
      tempFactor = 1.0 + (temperature - 30) * 0.03; // +3% per degree above 30
    } else if (temperature < 20) {
      tempFactor = 0.85;
    }

    const totalDailyLiters = baseLitersPerAcrePerDay * farmSize * soilFactor * stageFactor * weatherFactor * tempFactor;
    return Math.round(totalDailyLiters);
  };

  const dailyWater = calculateIrrigation();
  const selectedCropObj = crops.find((c) => c.id === selectedCropId) || crops[0];

  // Derive best irrigation method based on crop and soil
  const getSuggestedMethod = () => {
    if (selectedCropObj.id === "rice") return { name: "Flood / Alternate AWD", desc: "System of Rice Intensification with Alternate Wetting and Drying (AWD) is best to reduce methane and save 30% water." };
    if (selectedCropObj.id === "tea") return { name: "Overhead Micro-Sprinkler", desc: "Simulates cool mountain mist on mountain slopes which maintains foliage freshness." };
    if (selectedCropObj.id === "coconut" || selectedCropObj.id === "banana" || selectedCropObj.category === "Horticulture") return { name: "Sub-surface Drip Irrigation", desc: "Places emitters directly at root base to minimize wind evaporation losses on large crops." };
    if (soilType === "Sandy") return { name: "Frequent Micro-Drip", desc: "Sandy soils drain immediately; frequent localized drip prevents deep percolation water loss." };
    return { name: "Drip or Sprinkler System", desc: "Highly customizable, delivers water with 90% water application efficiency compared to flood." };
  };

  const suggestedMethod = getSuggestedMethod();

  // Create irrigation schedule
  const getWeeklySchedule = () => {
    if (weatherCondition === "Raining") {
      return [
        { day: "Monday", status: "Skip Irrigation", desc: "Sufficient rain detected. Conserve electricity." },
        { day: "Wednesday", status: "Skip Irrigation", desc: "Rain predicted. Let nature irrigate." },
        { day: "Friday", status: "Skip Irrigation", desc: "Monitor soil moisture; skip if soil is wet." }
      ];
    }

    const frequency = soilType === "Sandy" ? "Daily / Alternating" : "3 times a week";
    const duration = Math.round(45 * (farmSize / 1.0) * (growthStage === "Flowering/Fruiting" ? 1.2 : 0.8));

    if (soilType === "Sandy") {
      return [
        { day: "Mon / Tue", status: "Apply Water", desc: `Irrigate for ${Math.round(duration * 0.75)} mins in early morning.` },
        { day: "Wed / Thu", status: "Apply Water", desc: `Irrigate for ${Math.round(duration * 0.75)} mins. Focus on root zones.` },
        { day: "Fri / Sat", status: "Apply Water", desc: `Irrigate for ${Math.round(duration * 0.75)} mins. Do not water in midday heat.` }
      ];
    }

    return [
      { day: "Monday Sowing/Prep", status: "Irrigate", desc: `Drip-run for ${duration} mins to replenish soil moisture.` },
      { day: "Wednesday Check", status: "Irrigate", desc: `Drip-run for ${duration} mins. Check lateral leakage.` },
      { day: "Friday Sowing/Prep", status: "Irrigate", desc: `Drip-run for ${Math.round(duration * 1.1)} mins to carry through the hot weekend.` }
    ];
  };

  const weeklySchedule = getWeeklySchedule();

  return (
    <div id="water-calculator-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Inputs side */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-emerald-100 shadow-sm flex flex-col gap-4">
          <div>
            <h3 className="font-sans font-semibold text-lg text-emerald-900 flex items-center gap-1.5">
              <Droplets className="w-5 h-5 text-emerald-600 animate-bounce" />
              Smart Irrigation Planner
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Calculate exact water requirements and prevent water wastage.
            </p>
          </div>

          {/* Sizing & Crop Selector */}
          <div className="flex flex-col gap-3.5">
            {/* Crop selection */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Select Crop Grown</label>
              <select
                value={selectedCropId}
                onChange={(e) => setSelectedCropId(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 rounded-xl border border-emerald-100 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium"
              >
                {crops.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.imageUrl} {c.name} ({c.season})
                  </option>
                ))}
              </select>
            </div>

            {/* Farm size slider */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-stone-700 flex items-center gap-1">
                  <Scale className="w-3.5 h-3.5 text-stone-500" /> Farm Size
                </span>
                <span className="text-emerald-700">{farmSize} Acres</span>
              </div>
              <input
                type="range"
                min="0.2"
                max="10.0"
                step="0.1"
                value={farmSize}
                onChange={(e) => setFarmSize(parseFloat(e.target.value))}
                className="w-full h-1.5 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>

            {/* Soil Type */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Soil Classification</label>
              <div className="grid grid-cols-4 gap-1.5">
                {soils.map((st) => (
                  <button
                    key={st}
                    onClick={() => setSoilType(st)}
                    className={`px-1 py-2 text-xs font-semibold rounded-xl border text-center transition-all ${
                      soilType === st
                        ? "bg-emerald-600 border-emerald-600 text-white shadow-sm"
                        : "bg-stone-50 border-stone-100 text-stone-600 hover:bg-stone-100"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Crop Growth stage */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Current Growth Stage</label>
              <select
                value={growthStage}
                onChange={(e) => setGrowthStage(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-stone-50 rounded-xl border border-emerald-100 text-xs text-stone-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 font-medium"
              >
                {stages.map((stage) => (
                  <option key={stage} value={stage}>
                    🌱 {stage}
                  </option>
                ))}
              </select>
            </div>

            {/* Weather condition */}
            <div className="flex flex-col gap-1">
              <label className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Climate / Sky Condition</label>
              <div className="grid grid-cols-2 gap-2">
                {weatherOptions.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setWeatherCondition(opt)}
                    className={`px-2.5 py-2 text-xs font-semibold rounded-xl border text-left transition-all ${
                      weatherCondition === opt
                        ? "bg-emerald-50 border-emerald-500 text-emerald-800 shadow-sm"
                        : "bg-stone-50 border-stone-100 text-stone-600 hover:bg-stone-100"
                    }`}
                  >
                    {opt === "Sunny / Hot" && "☀️ Sunny / Hot"}
                    {opt === "Partly Cloudy" && "⛅ Partly Cloudy"}
                    {opt === "Overcast / Cool" && "☁️ Overcast / Cool"}
                    {opt === "Raining" && "🌧️ Monsoon Rain"}
                  </button>
                ))}
              </div>
            </div>

            {/* Ambient Temperature */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-stone-700">Ambient Temperature</span>
                <span className="text-emerald-700">{temperature}°C</span>
              </div>
              <input
                type="range"
                min="10"
                max="48"
                step="1"
                value={temperature}
                onChange={(e) => setTemperature(parseInt(e.target.value))}
                className="w-full h-1.5 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Outputs side */}
      <div className="lg:col-span-7 flex flex-col gap-6">
        <div className="bg-white/85 backdrop-blur-md rounded-3xl border border-emerald-100 shadow-md p-6 flex flex-col gap-6 relative overflow-hidden">
          {/* Main calculated results */}
          <div className="flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-br from-emerald-50/50 to-teal-50/50 p-5 rounded-2xl border border-emerald-100/50">
            {/* Dynamic Water Drop Graphic */}
            <div className="relative w-24 h-24 flex items-center justify-center">
              <div className="absolute inset-0 bg-emerald-500/10 rounded-full animate-ping" />
              <div className="w-20 h-20 bg-gradient-to-b from-sky-400 to-emerald-600 rounded-full flex flex-col items-center justify-center text-white shadow-md shadow-emerald-700/20">
                <Droplets className="w-6 h-6 animate-pulse" />
                <span className="text-xs font-semibold uppercase mt-0.5">Water</span>
              </div>
            </div>

            <div className="flex-1 text-center sm:text-left">
              <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">Required Sowing / Sparing Volume</span>
              <h4 className="text-3xl font-extrabold text-stone-800 mt-1">
                {dailyWater.toLocaleString()} <span className="text-lg font-normal text-stone-500">Liters / Day</span>
              </h4>
              <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                Calculated dynamically for <span className="font-semibold text-stone-700">{farmSize} Acres</span> of <span className="font-semibold text-stone-700">{selectedCropObj.name}</span> in the <span className="font-semibold text-stone-700">{growthStage}</span> phase under <span className="font-semibold text-stone-700">{temperature}°C {weatherCondition.toLowerCase()}</span> conditions.
              </p>
            </div>
          </div>

          {/* Irrigation Method Recommendation */}
          <div className="bg-stone-50/50 p-4 rounded-2xl border border-stone-100 flex flex-col gap-1.5">
            <h5 className="text-xs uppercase font-bold text-stone-500 tracking-wider">Physically Advised Sowing Method</h5>
            <div className="flex items-start gap-2.5">
              <div className="bg-emerald-100 text-emerald-800 p-2 rounded-xl mt-0.5">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-emerald-900">{suggestedMethod.name}</p>
                <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">{suggestedMethod.desc}</p>
              </div>
            </div>
          </div>

          {/* 7-Day / Weekly Irrigation schedule */}
          <div className="flex flex-col gap-3">
            <h5 className="text-xs uppercase font-bold text-stone-400 tracking-wider flex items-center gap-1">
              <Calendar className="w-4 h-4 text-emerald-600" /> Suggested Weekly Scheduling
            </h5>
            <div className="flex flex-col gap-2.5">
              {weeklySchedule.map((sched, idx) => (
                <div key={idx} className="bg-white p-4 rounded-2xl border border-stone-100 shadow-sm flex items-center justify-between gap-4 hover:border-emerald-200 transition-all">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-stone-800">{sched.day}</p>
                    <p className="text-xs text-stone-500 mt-0.5 leading-relaxed">{sched.desc}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className={`text-[10px] uppercase font-bold px-2.5 py-1 rounded-full ${
                      sched.status === "Skip Irrigation"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-emerald-100 text-emerald-800"
                    }`}>
                      {sched.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick tips notice */}
          <div className="bg-emerald-50/20 p-4 rounded-2xl border border-emerald-100/30 flex items-start gap-2">
            <Info className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
            <p className="text-[11px] text-emerald-900 leading-relaxed">
              <span className="font-semibold">Agronomist Tip:</span> Water loss can be reduced up to 35% by implementing morning mulching or utilizing drip-fertigation directly during the dawn and twilight hours (6 AM - 8 AM and 5 PM - 7 PM) when relative humidity is highest.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
