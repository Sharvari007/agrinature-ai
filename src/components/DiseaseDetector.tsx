import React, { useState } from "react";
import { UploadCloud, RefreshCw, Camera, AlertCircle, ShieldCheck, Sparkles } from "lucide-react";

interface DiseaseAnalysis {
  disease: string;
  confidence: string;
  severity: "Low" | "Medium" | "High" | "Critical";
  symptoms: string[];
  organicControl: string[];
  chemicalControl: string[];
  prevention: string[];
  isSimulated?: boolean;
}

export default function DiseaseDetector() {
  const [loading, setLoading] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState("Rice");
  const [uploadedBase64, setUploadedBase64] = useState<string | null>(null);
  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(null);
  const [result, setResult] = useState<DiseaseAnalysis | null>(null);

  const samples = [
    {
      id: "rice_blast",
      name: "Rice Blast (Spindle Spots)",
      crop: "Rice",
      emoji: "🌾",
      previewUrl: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&q=80&w=200", // generic agriculture/rice photo
    },
    {
      id: "potato_blight",
      name: "Late Blight of Potato (Watery Spots)",
      crop: "Potato",
      emoji: "🥔",
      previewUrl: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=200", // generic potato plant/dirt photo
    },
    {
      id: "tomato_leaf_curl",
      name: "Tomato Leaf Curl (Upward Curling)",
      crop: "Tomato",
      emoji: "🍅",
      previewUrl: "https://images.unsplash.com/photo-1592417817098-8f3d6eb19675?auto=format&fit=crop&q=80&w=200", // tomato leaf photo
    },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedSampleId(null);
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedBase64(reader.result as string);
      };
      reader.onerror = (err) => console.error(err);
      reader.readAsDataURL(file);
    }
  };

  const selectSample = (sample: typeof samples[0]) => {
    setSelectedSampleId(sample.id);
    setSelectedCrop(sample.crop);
    setUploadedBase64(null);
  };

  const runAnalysis = async () => {
    if (!uploadedBase64 && !selectedSampleId) return;
    setLoading(true);
    try {
      const response = await fetch("/api/disease-detection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cropName: selectedCrop,
          base64Image: uploadedBase64,
          sampleId: selectedSampleId,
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
    <div id="disease-detector-section" className="grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Upload Leaf Column */}
      <div className="lg:col-span-5 flex flex-col gap-6">
        <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl border border-emerald-100 shadow-sm flex flex-col gap-5">
          <div>
            <h3 className="font-sans font-semibold text-lg text-emerald-900 flex items-center gap-1.5">
              <Camera className="w-5 h-5 text-emerald-600 animate-pulse" />
              Leaf Disease Diagnosis
            </h3>
            <p className="text-xs text-stone-500 mt-1">
              Upload an image of your damaged crop leaf, or select one of our pre-analysed leaf symptom samples to run diagnostic AI tests.
            </p>
          </div>

          {/* Slices of presets */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Select Symptom Specimen</span>
            <div className="flex flex-col gap-2">
              {samples.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => selectSample(sample)}
                  className={`p-3 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                    selectedSampleId === sample.id
                      ? "bg-emerald-50 border-emerald-300 shadow-sm"
                      : "bg-stone-50/80 border-stone-100 hover:border-emerald-200"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-xl shadow-inner">
                    {sample.emoji}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-stone-800 truncate">{sample.name}</p>
                    <p className="text-[10px] text-stone-400">Crop: {sample.crop}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-stone-100 my-1" />

          {/* User Image upload */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">Or Upload Your Leaf Image</span>
              <select
                value={selectedCrop}
                onChange={(e) => setSelectedCrop(e.target.value)}
                className="px-2 py-0.5 bg-stone-50 rounded-lg border border-stone-200 text-[10px] text-stone-600 font-bold"
              >
                <option value="Rice">Rice</option>
                <option value="Potato">Potato</option>
                <option value="Tomato">Tomato</option>
                <option value="Chilli">Chilli</option>
                <option value="Mango">Mango</option>
                <option value="Cotton">Cotton</option>
              </select>
            </div>

            <label className="border-2 border-dashed border-stone-200 hover:border-emerald-400 bg-stone-50/30 rounded-2xl p-5 text-center cursor-pointer flex flex-col items-center justify-center gap-2 transition-all">
              {uploadedBase64 ? (
                <div className="relative">
                  <img
                    src={uploadedBase64}
                    alt="Uploaded leaf"
                    className="w-24 h-24 object-cover rounded-xl border border-stone-200 shadow-inner"
                  />
                  <div className="absolute -bottom-1.5 -right-1.5 bg-emerald-600 text-white p-1 rounded-full shadow-md">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                </div>
              ) : (
                <>
                  <UploadCloud className="w-7 h-7 text-emerald-600" />
                  <span className="text-xs text-stone-700 font-semibold">Take picture or upload photo</span>
                  <span className="text-[10px] text-stone-400">Supports direct mobile camera capture</span>
                </>
              )}
              <input type="file" accept="image/*" onChange={handleFileUpload} className="hidden" />
            </label>
          </div>

          {/* Trigger button */}
          <button
            onClick={runAnalysis}
            disabled={loading || (!uploadedBase64 && !selectedSampleId)}
            className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-700 hover:to-teal-800 text-white font-sans font-bold text-sm rounded-2xl shadow-lg shadow-emerald-700/15 flex items-center justify-center gap-2 transition-all active:scale-[0.98] disabled:opacity-50"
          >
            {loading ? (
              <>
                <RefreshCw className="w-5 h-5 animate-spin" />
                Diagnosing Leaf Diseases with AI...
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                Detect Pest & Disease
              </>
            )}
          </button>
        </div>
      </div>

      {/* Analysis Output Column */}
      <div className="lg:col-span-7">
        {result ? (
          <div className="bg-white/85 backdrop-blur-md rounded-3xl border border-emerald-100 shadow-md p-6 flex flex-col gap-6 relative overflow-hidden">
            {/* Disease title block */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-rose-50/20 p-4 rounded-2xl border border-rose-100/30">
              <div>
                <span className="text-[10px] uppercase font-bold text-rose-800 tracking-wider">AI DIAGNOSIS IDENTIFICATION</span>
                <h4 className="text-lg font-bold text-rose-950">{result.disease}</h4>
                <div className="flex items-center gap-2 mt-1.5">
                  <span className="text-[10px] font-bold text-stone-400">Severity:</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    result.severity === "Low" ? "bg-emerald-100 text-emerald-800" :
                    result.severity === "Medium" ? "bg-yellow-100 text-yellow-800" :
                    result.severity === "High" ? "bg-orange-100 text-orange-800" :
                    "bg-rose-100 text-rose-800"
                  }`}>
                    {result.severity}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-[10px] uppercase font-bold text-stone-400 block">AI Confidence</span>
                  <span className="text-sm font-extrabold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-lg border border-emerald-100">
                    {result.confidence}
                  </span>
                </div>
              </div>
            </div>

            {/* Observed symptoms list */}
            <div className="flex flex-col gap-2">
              <h5 className="text-xs uppercase font-bold text-stone-400 tracking-wider">Detected Leaf Damage Symptoms</h5>
              <ul className="list-disc pl-4 space-y-1 text-xs text-stone-600 leading-relaxed">
                {result.symptoms.map((sym, i) => (
                  <li key={i}>{sym}</li>
                ))}
              </ul>
            </div>

            {/* Treatment organic and chemical tabs */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Organic controls */}
              <div className="bg-emerald-50/30 p-4 rounded-2xl border border-emerald-50 flex flex-col gap-2.5">
                <h5 className="text-[11px] uppercase font-bold text-emerald-800 tracking-wider">🌿 Eco-Friendly / Organic Control</h5>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-stone-700 leading-relaxed">
                  {result.organicControl.map((oc, i) => (
                    <li key={i}>{oc}</li>
                  ))}
                </ul>
              </div>

              {/* Chemical controls */}
              <div className="bg-blue-50/20 p-4 rounded-2xl border border-blue-100/50 flex flex-col gap-2.5">
                <h5 className="text-[11px] uppercase font-bold text-blue-800 tracking-wider">🧪 Safe Chemical Treatments</h5>
                <ul className="list-disc pl-4 space-y-1.5 text-xs text-stone-700 leading-relaxed">
                  {result.chemicalControl.map((cc, i) => (
                    <li key={i}>{cc}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Preventative actions */}
            <div className="bg-stone-50/50 p-4 rounded-2xl border border-stone-100 flex flex-col gap-2">
              <h5 className="text-xs uppercase font-bold text-stone-500 tracking-wider">Preventative Agronomy Practices</h5>
              <ul className="list-disc pl-4 space-y-1 text-xs text-stone-600 leading-relaxed">
                {result.prevention.map((prev, i) => (
                  <li key={i}>{prev}</li>
                ))}
              </ul>
            </div>

            {/* Footnote */}
            {result.isSimulated && (
              <span className="text-[10px] font-semibold text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg inline-block border border-amber-100 self-start">
                💡 {result.errorMsg}
              </span>
            )}
          </div>
        ) : (
          <div className="bg-white/80 rounded-3xl border border-emerald-100 p-12 text-center text-stone-500 shadow-sm flex flex-col items-center justify-center gap-3">
            <div className="w-16 h-16 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 mb-2">
              <AlertCircle className="w-8 h-8" />
            </div>
            <h4 className="font-sans font-bold text-stone-700 text-base">Awaiting Diagnostic Leaf Image</h4>
            <p className="text-xs text-stone-400 max-w-xs mx-auto leading-relaxed">
              Upload a picture of your crop leaf or click on one of our disease symptom samples on the left. The AI model will identify the disease and provide organic/chemical cure plans.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
