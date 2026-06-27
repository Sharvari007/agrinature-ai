import React, { useState } from "react";
import { SoilParams, SoilAnalysisResult } from "../types";
import { HelpCircle, RefreshCw, UploadCloud, CheckCircle, Flame, Droplets, Leaf, ShieldAlert, Sparkles } from "lucide-react";

export default function SoilTester() {
  const [params, setParams] = useState<SoilParams>({
    ph: 6.5,
    nitrogen: 35,
    phosphorus: 18,
    potassium: 120,
    moisture: 32,
    organicCarbon: 0.52,
    ec: 1.2,
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SoilAnalysisResult | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [uploadText, setUploadText] = useState<string>("");

  const samples = [
    {
      name: "Clayey Loam (Standard)",
      params: { ph: 6.2, nitrogen: 45, phosphorus: 12, potassium: 140, moisture: 35, organicCarbon: 0.45, ec: 1.1 },
      reportText: "Official Soil testing center, Punjab. Found mild phosphorus deficiency. Recommended biofertilizers.",
    },
    {
      name: "Acidic Slopes (Tea/Coffee Land)",
      params: { ph: 4.8, nitrogen: 20, phosphorus: 28, potassium: 90, moisture: 25, organicCarbon: 0.95, ec: 0.8 },
      reportText: "Mountain slope soil. High organic matter, very low pH. High leaching of nitrogen observed.",
    },
    {
      name: "Alkaline Cotton Soil",
      params: { ph: 8.2, nitrogen: 15, phosphorus: 8, potassium: 210, moisture: 18, organicCarbon: 0.35, ec: 1.9 },
      reportText: "Black regur soil from Gujarat district. High potassium reserves, severe nitrogen and carbon deficits.",
    },
  ];

  const handleSampleClick = (sample: typeof samples[0]) => {
    setParams(sample.params);
    setUploadText(sample.reportText);
    setFileName("sample_report.pdf");
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      // Simulate file content reading
      setUploadText(`Uploaded Soil Lab Report: ${file.name}. Lab parameters indicate typical alluvial properties. Elevated trace salts, moderate compaction. Ideal moisture capacity estimated at 30%.`);
    }
  };

  const runAnalysis = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/soil-analysis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...params,
          uploadedReportText: uploadText,
        }),
      });
      const data = await response.json();
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="soil-tester-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Parameter Entry Column */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-emerald-100 shadow-sm flex flex-col gap-5">
          <div>
            <h3 className="font-sans font-semibold text-lg text-emerald-900 flex items-center gap-1.5">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              Soil Diagnosis Input
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Enter your soil report specifications manually or try one of our Indian soil presets.
            </p>
          </div>

          {/* Preset Buttons */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Load Diagnostic Presets</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2">
              {samples.map((sample) => (
                <button
                  key={sample.name}
                  onClick={() => handleSampleClick(sample)}
                  className="px-3 py-2 bg-stone-50/80 border border-stone-100 rounded-xl text-left text-xs text-stone-700 hover:border-emerald-300 hover:bg-emerald-50/30 font-medium transition-all"
                >
                  🌾 {sample.name}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-stone-100 my-1" />

          {/* Lab Report Upload */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Upload Soil Lab Document</span>
            <label className="border-2 border-dashed border-stone-200 hover:border-emerald-400 bg-stone-50/30 rounded-2xl p-4 text-center cursor-pointer flex flex-col items-center justify-center gap-1.5 transition-all">
              <UploadCloud className="w-6 h-6 text-emerald-600" />
              <span className="text-xs text-stone-700 font-semibold">
                {fileName ? fileName : "Drag & drop or browse PDF / Image"}
              </span>
              <span className="text-[10px] text-stone-400">PDF, JPG, PNG up to 5MB</span>
              <input type="file" accept=".pdf,.png,.jpg,.jpeg" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          <div className="border-t border-stone-100 my-1" />

          {/* Manual sliders */}
          <div className="flex flex-col gap-4">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Soil Chemistry Sliders</span>
            
            {/* pH */}
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-stone-700 flex items-center gap-1">
                  🧪 Soil pH <span className="text-[10px] text-stone-400 font-normal">({params.ph < 6 ? 'Acidic' : params.ph > 7.5 ? 'Alkaline' : 'Neutral'})</span>
                </span>
                <span className="text-emerald-700">{params.ph}</span>
              </div>
              <input
                type="range"
                min="3.5"
                max="10.0"
                step="0.1"
                value={params.ph}
                onChange={(e) => setParams({ ...params, ph: parseFloat(e.target.value) })}
                className="w-full h-1.5 bg-stone-100 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />
            </div>

            {/* NPK Cluster */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col gap-1">
                <span className="text-[10px] font-bold text-red-700">Nitrogen (N)</span>
                <input
                  type="number"
                  value={params.nitrogen}
                  onChange={(e) => setParams({ ...params, nitrogen: parseInt(e.target.value) || 0 })}
                  className="w-full text-sm font-semibold bg-transparent focus:outline-none text-stone-800"
                />
                <span className="text-[9px] text-stone-400">kg/acre</span>
              </div>
              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col gap-1">
                <span className="text-[10px] font-bold text-amber-700">Phosphorus (P)</span>
                <input
                  type="number"
                  value={params.phosphorus}
                  onChange={(e) => setParams({ ...params, phosphorus: parseInt(e.target.value) || 0 })}
                  className="w-full text-sm font-semibold bg-transparent focus:outline-none text-stone-800"
                />
                <span className="text-[9px] text-stone-400">kg/acre</span>
              </div>
              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col gap-1">
                <span className="text-[10px] font-bold text-blue-700">Potassium (K)</span>
                <input
                  type="number"
                  value={params.potassium}
                  onChange={(e) => setParams({ ...params, potassium: parseInt(e.target.value) || 0 })}
                  className="w-full text-sm font-semibold bg-transparent focus:outline-none text-stone-800"
                />
                <span className="text-[9px] text-stone-400">kg/acre</span>
              </div>
            </div>

            {/* OC, Moisture, EC */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col gap-1">
                <span className="text-[10px] font-semibold text-stone-500">Organic Carbon</span>
                <input
                  type="number"
                  step="0.01"
                  value={params.organicCarbon}
                  onChange={(e) => setParams({ ...params, organicCarbon: parseFloat(e.target.value) || 0 })}
                  className="w-full text-sm font-semibold bg-transparent focus:outline-none text-stone-800"
                />
                <span className="text-[9px] text-stone-400">% (Target &gt;0.5)</span>
              </div>
              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col gap-1">
                <span className="text-[10px] font-semibold text-stone-500">Moisture</span>
                <input
                  type="number"
                  value={params.moisture}
                  onChange={(e) => setParams({ ...params, moisture: parseInt(e.target.value) || 0 })}
                  className="w-full text-sm font-semibold bg-transparent focus:outline-none text-stone-800"
                />
                <span className="text-[9px] text-stone-400">% content</span>
              </div>
              <div className="bg-stone-50 p-2.5 rounded-xl border border-stone-100 flex flex-col gap-1">
                <span className="text-[10px] font-semibold text-stone-500">Cond. (EC)</span>
                <input
                  type="number"
                  step="0.1"
                  value={params.ec}
                  onChange={(e) => setParams({ ...params, ec: parseFloat(e.target.value) || 0 })}
                  className="w-full text-sm font-semibold bg-transparent focus:outline-none text-stone-800"
                />
                <span className="text-[9px] text-stone-400">dS/m</span>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <button
            onClick={runAnalysis}
            disabled={loading}
            className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-sans font-bold text-sm rounded-2xl shadow-lg shadow-emerald-700/15 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Interpreting Soil with AI...
              </>
            ) : (
              <>
                <CheckCircle className="w-5 h-5" />
                Analyze Soil & Recommend Crops
              </>
            )}
          </button>
        </div>
      </div>

      {/* Output Advice Column */}
      <div className="lg:col-span-7">
        {result ? (
          <div className="bg-white/85 backdrop-blur-md rounded-3xl border border-emerald-100 shadow-md p-6 flex flex-col gap-6 relative overflow-hidden">
            {/* Status indicator banner */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100/50">
              <div>
                <span className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">AI Soil Quality Status</span>
                <h4 className="text-lg font-bold text-emerald-900">{result.status}</h4>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-stone-400 block">Soil Score</span>
                  <span className="text-xs text-stone-500">Target score is 85+</span>
                </div>
                <div className="w-14 h-14 rounded-full bg-emerald-600 flex items-center justify-center text-white text-lg font-extrabold shadow-inner shadow-black/10">
                  {result.healthScore}
                </div>
              </div>
            </div>

            {/* AI analysis textual explanation */}
            <div className="flex flex-col gap-2">
              <h5 className="text-xs uppercase font-bold text-stone-400 tracking-wider">Detailed Agronomic Analysis</h5>
              <p className="text-sm text-stone-700 leading-relaxed bg-stone-50/50 p-4 rounded-2xl border border-stone-100">
                {result.analysis}
              </p>
              {result.isSimulated && (
                <span className="text-[10px] font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg inline-block border border-amber-100 mt-1 self-start">
                  💡 {result.errorMsg}
                </span>
              )}
            </div>

            {/* Recommendations Grid */}
            <div className="flex flex-col gap-3">
              <h5 className="text-xs uppercase font-bold text-stone-400 tracking-wider">Nutrition & Organic Manure Advice</h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {result.recommendations.map((rec, i) => (
                  <div
                    key={i}
                    className={`p-4 rounded-2xl border flex flex-col gap-1.5 ${
                      rec.type === "organic"
                        ? "bg-emerald-50/40 border-emerald-100"
                        : "bg-blue-50/20 border-blue-100/80"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <h6 className="text-xs font-bold text-stone-800 uppercase tracking-wide">{rec.title}</h6>
                      <span className={`text-[9px] uppercase font-bold px-2 py-0.5 rounded-full ${
                        rec.type === "organic"
                          ? "bg-emerald-100/70 text-emerald-800"
                          : "bg-blue-100/70 text-blue-800"
                      }`}>
                        {rec.type}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">{rec.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Best Suited Crops */}
            <div className="flex flex-col gap-3">
              <h5 className="text-xs uppercase font-bold text-stone-400 tracking-wider">Top Recommended Crops for this Soil</h5>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {result.suitableCrops.map((crop, i) => (
                  <div key={i} className="p-3.5 bg-stone-50/60 rounded-xl border border-stone-100/80 flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-bold text-stone-800 truncate">🌱 {crop.name}</p>
                      <p className="text-[11px] text-stone-500 mt-0.5">Duration: {crop.duration}</p>
                      <p className="text-[11px] text-emerald-800 font-medium">Est: {crop.yieldEst}</p>
                    </div>
                    <div className="text-center">
                      <span className="text-[9px] uppercase font-semibold text-stone-400 block">Match</span>
                      <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100">
                        {crop.suitability}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white/80 rounded-3xl border border-emerald-100 p-12 text-center text-stone-500 shadow-sm flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-2">
              <Leaf className="w-8 h-8" />
            </div>
            <h4 className="font-sans font-bold text-stone-700 text-base">Awaiting Soil Health Analysis</h4>
            <p className="text-xs text-stone-400 max-w-xs mx-auto leading-relaxed">
              Adjust the soil parameters on the left or load a lab preset. Press "Analyze Soil" to receive professional AI recommendations.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
