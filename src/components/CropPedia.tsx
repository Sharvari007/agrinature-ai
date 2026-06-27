import React, { useState } from "react";
import { CROPS_DATABASE } from "../data/crops";
import { CropInfo } from "../types";
import { Search, Sprout, Filter, BookOpen, Droplets, ShieldAlert, Thermometer, HelpCircle } from "lucide-react";

export default function CropPedia() {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedState, setSelectedState] = useState<string>("All States");
  const [selectedCrop, setSelectedCrop] = useState<CropInfo | null>(CROPS_DATABASE[0]);

  const categories = ["All", "Grain", "Cash Crop", "Horticulture", "Pulse & Oilseed"];

  const statesList = [
    "All States",
    "Andhra Pradesh",
    "Assam",
    "Bihar",
    "Goa",
    "Gujarat",
    "Haryana",
    "Himachal Pradesh",
    "Karnataka",
    "Kerala",
    "Madhya Pradesh",
    "Maharashtra",
    "Meghalaya",
    "Odisha",
    "Punjab",
    "Rajasthan",
    "Tamil Nadu",
    "Telangana",
    "Uttar Pradesh",
    "Uttarakhand",
    "West Bengal"
  ];

  const filteredCrops = CROPS_DATABASE.filter((crop) => {
    const matchesSearch = crop.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          crop.scientificName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = activeCategory === "All" || crop.category === activeCategory;
    const matchesState = selectedState === "All States" || crop.states.some(st => st.toLowerCase().includes(selectedState.toLowerCase()));
    return matchesSearch && matchesCategory && matchesState;
  });

  return (
    <div id="croppedia-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Crop List Side */}
      <div className="lg:col-span-5 flex flex-col gap-4">
        <div className="bg-white/80 backdrop-blur-md p-5 rounded-3xl border border-emerald-100 shadow-sm flex flex-col gap-3.5">
          <h3 className="font-sans font-semibold text-lg text-emerald-900 flex items-center gap-2">
            <Sprout className="w-5 h-5 text-emerald-600" />
            Indian Crops Dictionary
          </h3>
          
          {/* Search Bar */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-emerald-600/70" />
            <input
              type="text"
              placeholder="Search crop name, scientific name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-stone-50 rounded-2xl border border-emerald-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-stone-800 placeholder:text-stone-400"
            />
          </div>

          {/* Filter by State */}
          <div className="flex flex-col gap-1">
            <label className="text-[10px] uppercase font-bold text-stone-400 tracking-wider flex items-center gap-1">
              <Filter className="w-3 h-3 text-emerald-600" /> State-Wise Cultivation Filter
            </label>
            <select
              value={selectedState}
              onChange={(e) => {
                const newState = e.target.value;
                setSelectedState(newState);
                // Auto-select first matching crop
                const firstMatch = CROPS_DATABASE.find((crop) => {
                  const matchesCategory = activeCategory === "All" || crop.category === activeCategory;
                  const matchesState = newState === "All States" || crop.states.some(st => st.toLowerCase().includes(newState.toLowerCase()));
                  return matchesCategory && matchesState;
                });
                if (firstMatch) {
                  setSelectedCrop(firstMatch);
                }
              }}
              className="w-full px-3 py-2 bg-stone-50 rounded-xl border border-emerald-100 text-xs text-stone-700 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              {statesList.map((st) => (
                <option key={st} value={st}>
                  📍 {st}
                </option>
              ))}
            </select>
          </div>

          {/* Categories Pill Bar */}
          <div className="flex flex-col gap-1">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Crop Category</span>
            <div className="flex flex-wrap gap-1.5 overflow-x-auto pb-1">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setActiveCategory(category);
                    const firstMatch = CROPS_DATABASE.find((crop) => {
                      const matchesCategory = category === "All" || crop.category === category;
                      const matchesState = selectedState === "All States" || crop.states.some(st => st.toLowerCase().includes(selectedState.toLowerCase()));
                      return matchesCategory && matchesState;
                    });
                    if (firstMatch) {
                      setSelectedCrop(firstMatch);
                    }
                  }}
                  className={`px-3 py-1 text-xs rounded-xl font-medium transition-all ${
                    activeCategory === category
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-stone-50 text-stone-600 hover:bg-emerald-50"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Scrollable Crops Stack */}
        <div className="max-h-[500px] overflow-y-auto pr-1 flex flex-col gap-2.5">
          {filteredCrops.length > 0 ? (
            filteredCrops.map((crop) => (
              <button
                key={crop.id}
                onClick={() => setSelectedCrop(crop)}
                className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center gap-3.5 ${
                  selectedCrop?.id === crop.id
                    ? "bg-emerald-50 border-emerald-300 shadow-sm translate-x-1"
                    : "bg-white/80 border-stone-100 hover:bg-stone-50"
                }`}
              >
                <div className="w-12 h-12 rounded-2xl bg-emerald-100/50 flex items-center justify-center text-2xl shadow-inner">
                  {crop.imageUrl}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-sans font-semibold text-stone-800 text-sm truncate">{crop.name}</h4>
                    <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-100/50 px-2 py-0.5 rounded-full">
                      {crop.season}
                    </span>
                  </div>
                  <p className="text-xs text-stone-500 italic truncate">{crop.scientificName}</p>
                  <p className="text-xs text-emerald-600 font-medium mt-0.5">{crop.category}</p>
                </div>
              </button>
            ))
          ) : (
            <div className="bg-white/50 p-8 rounded-2xl border border-stone-100 text-center text-stone-500">
              No crops match your state and category filters.
            </div>
          )}
        </div>
      </div>

      {/* Detailed view */}
      <div className="lg:col-span-7">
        {selectedCrop ? (
          <div className="bg-white/85 backdrop-blur-md rounded-3xl border border-emerald-100 shadow-md p-6 flex flex-col gap-6 relative overflow-hidden">
            {/* Background organic design watermarks */}
            <div className="absolute right-0 top-0 -mr-16 -mt-16 w-48 h-48 rounded-full bg-emerald-50 opacity-40 blur-3xl pointer-events-none" />

            {/* Header info */}
            <div className="flex items-start gap-4 pb-4 border-b border-stone-100">
              <div className="w-16 h-16 rounded-3xl bg-emerald-100/40 flex items-center justify-center text-4xl shadow-inner border border-emerald-200/50">
                {selectedCrop.imageUrl}
              </div>
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-sans font-bold text-2xl text-stone-800">{selectedCrop.name}</h2>
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700">
                    {selectedCrop.category}
                  </span>
                </div>
                <p className="text-sm text-stone-500 italic font-mono mt-0.5">Scientific Name: {selectedCrop.scientificName}</p>
              </div>
            </div>

            {/* Quick specifications grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-stone-50/50 p-3 rounded-2xl border border-stone-100/80">
                <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Growing Season</span>
                <span className="text-sm font-semibold text-emerald-800">{selectedCrop.season}</span>
              </div>
              <div className="bg-stone-50/50 p-3 rounded-2xl border border-stone-100/80">
                <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Ideal Soil pH</span>
                <span className="text-sm font-semibold text-emerald-800">{selectedCrop.soilPh}</span>
              </div>
              <div className="bg-stone-50/50 p-3 rounded-2xl border border-stone-100/80">
                <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Market Demand</span>
                <span className={`text-sm font-semibold px-2 py-0.5 rounded-lg inline-block ${
                  selectedCrop.marketDemand === "High" || selectedCrop.marketDemand === "Export-oriented"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-yellow-50 text-yellow-700"
                }`}>
                  {selectedCrop.marketDemand}
                </span>
              </div>
              <div className="bg-stone-50/50 p-3 rounded-2xl border border-stone-100/80">
                <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Temperature Range</span>
                <span className="text-sm font-semibold text-stone-700 flex items-center gap-1">
                  <Thermometer className="w-3.5 h-3.5 text-orange-500" />
                  {selectedCrop.temperature}
                </span>
              </div>
              <div className="bg-stone-50/50 p-3 rounded-2xl border border-stone-100/80">
                <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Rainfall Range</span>
                <span className="text-sm font-semibold text-stone-700 flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-teal-500" />
                  {selectedCrop.rainfall}
                </span>
              </div>
              <div className="bg-stone-50/50 p-3 rounded-2xl border border-stone-100/80">
                <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Growth Duration</span>
                <span className="text-sm font-semibold text-stone-700">{selectedCrop.duration}</span>
              </div>
            </div>

            {/* Suitable States & Soil */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-emerald-50/30 p-4 rounded-2xl border border-emerald-50">
                <h4 className="text-xs uppercase font-bold text-emerald-800 mb-2 tracking-wider">Major Cultivating States</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedCrop.states.map((st) => {
                    const isMatched = selectedState !== "All States" && st.toLowerCase().includes(selectedState.toLowerCase());
                    return (
                      <span 
                        key={st} 
                        className={`px-2 py-0.5 border text-xs rounded-lg transition-all ${
                          isMatched 
                            ? "bg-emerald-600 border-emerald-600 text-white font-semibold shadow-sm scale-105" 
                            : "bg-white border-emerald-100 text-stone-700"
                        }`}
                      >
                        📍 {st}
                      </span>
                    );
                  })}
                </div>
              </div>
              <div className="bg-emerald-50/30 p-4 rounded-2xl border border-emerald-50">
                <h4 className="text-xs uppercase font-bold text-emerald-800 mb-2 tracking-wider">Suitable Soil Type</h4>
                <p className="text-xs text-stone-600 leading-relaxed">{selectedCrop.soilType}</p>
              </div>
            </div>

            {/* Water and Irrigation */}
            <div className="bg-stone-50/30 p-4 rounded-2xl border border-stone-100 flex flex-col gap-2">
              <h4 className="text-xs uppercase font-bold text-stone-500 tracking-wider flex items-center gap-1.5">
                <Droplets className="w-4 h-4 text-emerald-600" /> Water & Irrigation Framework
              </h4>
              <p className="text-xs text-stone-600"><span className="font-semibold">Requirement: </span>{selectedCrop.waterRequirement}</p>
              <div className="flex flex-wrap gap-2 mt-1">
                <span className="text-[10px] font-bold text-stone-400 uppercase">Suggested Methods:</span>
                {selectedCrop.irrigationMethods.map((m) => (
                  <span key={m} className="px-2.5 py-0.5 bg-sky-50 border border-sky-100 text-sky-700 text-[11px] rounded-lg">
                    💧 {m}
                  </span>
                ))}
              </div>
            </div>

            {/* Manures & Fertilizer recommendations */}
            <div className="bg-emerald-50/20 p-4 rounded-2xl border border-emerald-50/60 flex flex-col gap-3">
              <h4 className="text-xs uppercase font-bold text-emerald-800 tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-emerald-600" /> Soil Nutrition & Organic Manure Schedule
              </h4>
              <div className="text-xs text-stone-700">
                <p className="font-semibold text-emerald-900 mb-1">Standard N:P:K Dose:</p>
                <p className="bg-white px-3 py-1.5 rounded-xl border border-stone-100 font-mono text-stone-600 text-[11px] mb-3">
                  {selectedCrop.fertilizerSchedule}
                </p>
                <p className="font-semibold text-emerald-900 mb-1.5">Recommended Organic Manures:</p>
                <ul className="list-disc pl-4 space-y-1 text-stone-600 leading-relaxed text-[11px]">
                  {selectedCrop.manureRecommendations.map((rec, i) => (
                    <li key={i}>{rec}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Pests and Common Diseases */}
            <div className="bg-rose-50/10 p-4 rounded-2xl border border-rose-100/50 flex flex-col gap-3">
              <h4 className="text-xs uppercase font-bold text-rose-800 tracking-wider flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-rose-600" /> Common Pests, Diseases & Prevention
              </h4>
              <div className="space-y-3">
                {selectedCrop.pestsAndDiseases.map((pest, i) => (
                  <div key={i} className="bg-white p-3 rounded-xl border border-stone-100 shadow-sm flex flex-col gap-1">
                    <p className="text-xs font-semibold text-rose-900">⚠️ {pest.name}</p>
                    <p className="text-[11px] text-stone-500 leading-relaxed"><span className="font-medium text-stone-700">Symptoms:</span> {pest.symptoms}</p>
                    <p className="text-[11px] text-emerald-800 leading-relaxed"><span className="font-medium text-stone-700">Treatment:</span> {pest.treatment}</p>
                  </div>
                ))}
              </div>
              <div className="mt-1">
                <p className="text-[10px] uppercase font-bold text-stone-400 mb-1">Preventative Farming Advice:</p>
                <ul className="list-disc pl-4 space-y-0.5 text-stone-600 text-[11px]">
                  {selectedCrop.preventionMethods.map((pm, i) => (
                    <li key={i}>{pm}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Harvesting, Storage & Yield */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="bg-stone-50/40 p-3.5 rounded-2xl border border-stone-100">
                <h5 className="text-[10px] uppercase font-bold text-stone-400 tracking-wider mb-1">Harvesting & Yield</h5>
                <p className="text-xs text-stone-700"><span className="font-medium">Time: </span>{selectedCrop.harvestingTime}</p>
                <p className="text-xs text-emerald-700 font-semibold mt-1"><span className="font-medium text-stone-700">Est. Yield: </span>{selectedCrop.yieldEstimation}</p>
              </div>
              <div className="bg-stone-50/40 p-3.5 rounded-2xl border border-stone-100">
                <h5 className="text-[10px] uppercase font-bold text-stone-400 tracking-wider mb-1">Storage Guidelines</h5>
                <p className="text-xs text-stone-600 leading-relaxed">{selectedCrop.storageMethods}</p>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white/80 rounded-3xl border border-stone-100 p-12 text-center text-stone-500">
            Select an Indian crop on the left side to see details.
          </div>
        )}
      </div>
    </div>
  );
}
