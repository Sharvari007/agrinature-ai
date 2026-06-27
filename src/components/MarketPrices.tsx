import React, { useState, useEffect } from "react";
import { MandiPrice } from "../types";
import { Search, TrendingUp, Filter, MapPin, RefreshCw, Info } from "lucide-react";

export default function MarketPrices() {
  const [prices, setPrices] = useState<MandiPrice[]>([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedState, setSelectedState] = useState("All");

  const fetchMandiPrices = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/market-prices");
      const data = await response.json();
      setPrices(data.mandiPrices || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMandiPrices();
  }, []);

  const states = ["All", "Punjab", "Haryana", "Karnataka", "Maharashtra", "Gujarat", "Uttar Pradesh", "West Bengal"];

  const filteredPrices = prices.filter((item) => {
    const matchesSearch = item.crop.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.market.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesState = selectedState === "All" || item.state === selectedState;
    return matchesSearch && matchesState;
  });

  return (
    <div className="flex flex-col gap-6" id="market-prices-section">
      {/* Header controls card */}
      <div className="bg-white/80 backdrop-blur-md p-5 rounded-3xl border border-emerald-100 shadow-sm flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        <div className="flex-1">
          <h3 className="font-sans font-semibold text-lg text-emerald-900 flex items-center gap-1.5">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            Live Mandi Market Price Board
          </h3>
          <p className="text-xs text-stone-500 mt-0.5">
            Real-time crop prices across agricultural markets (mandis) in India.
          </p>
        </div>

        {/* Sync Indicator */}
        <button
          onClick={fetchMandiPrices}
          disabled={loading}
          className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100 text-emerald-700 rounded-xl text-xs font-bold flex items-center gap-1.5 self-start transition-all"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          Refresh Mandis
        </button>
      </div>

      {/* Grid containing filtering control and main listings */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* State filters sidebar */}
        <div className="lg:col-span-3 flex flex-col gap-4">
          <div className="bg-white/80 backdrop-blur-md p-4 rounded-3xl border border-emerald-100 shadow-sm">
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider flex items-center gap-1 mb-2">
              <Filter className="w-3.5 h-3.5 text-emerald-600" /> Filter State Mandi
            </span>
            <div className="flex flex-row lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
              {states.map((st) => (
                <button
                  key={st}
                  onClick={() => setSelectedState(st)}
                  className={`px-3 py-2 text-xs font-semibold rounded-xl text-left transition-all shrink-0 lg:shrink-1 ${
                    selectedState === st
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-stone-50 text-stone-700 hover:bg-emerald-50"
                  }`}
                >
                  📍 {st}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-emerald-50/20 p-4 rounded-3xl border border-emerald-100/30 flex items-start gap-2 text-left">
            <Info className="w-4 h-4 text-emerald-700 mt-0.5 shrink-0" />
            <p className="text-[10px] text-emerald-900 leading-relaxed">
              Price values are indexed in <span className="font-bold">Indian Rupees (₹) per Quintal (100 kg)</span> unless specified. Sugar cane prices are represented per Ton.
            </p>
          </div>
        </div>

        {/* Price listings sheet */}
        <div className="lg:col-span-9 flex flex-col gap-4">
          {/* Quick search input */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3 w-4 h-4 text-stone-400" />
            <input
              type="text"
              placeholder="Search for crop or local mandi market (e.g. Khanna, Lasalgaon, Agra)..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-white rounded-2xl border border-emerald-100 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-stone-800 placeholder:text-stone-400 shadow-sm"
            />
          </div>

          {/* Table list */}
          <div className="bg-white/80 rounded-3xl border border-emerald-100 shadow-sm overflow-hidden">
            {loading ? (
              <div className="p-16 text-center text-stone-500 flex flex-col items-center justify-center gap-2">
                <RefreshCw className="w-8 h-8 animate-spin text-emerald-600" />
                <span className="text-sm font-semibold">Updating Live Mandi Indexes...</span>
              </div>
            ) : filteredPrices.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left">
                  <thead>
                    <tr className="bg-emerald-50/40 text-emerald-900 text-xs font-bold uppercase border-b border-emerald-100/50">
                      <th className="p-4">Crop Name</th>
                      <th className="p-4">Mandi Market</th>
                      <th className="p-4">State</th>
                      <th className="p-4 text-right">Min Price</th>
                      <th className="p-4 text-right">Max Price</th>
                      <th className="p-4 text-right">Avg Price</th>
                      <th className="p-4 text-center">Trend (Daily)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100 text-stone-700 text-xs">
                    {filteredPrices.map((item) => (
                      <tr key={item.id} className="hover:bg-stone-50/50 transition-all">
                        <td className="p-4 font-bold text-stone-850">🌾 {item.crop}</td>
                        <td className="p-4 font-mono text-stone-600">{item.market}</td>
                        <td className="p-4 font-medium">📍 {item.state}</td>
                        <td className="p-4 text-right font-mono text-stone-500">₹{item.minPrice.toLocaleString()}</td>
                        <td className="p-4 text-right font-mono text-stone-500">₹{item.maxPrice.toLocaleString()}</td>
                        <td className="p-4 text-right font-mono font-bold text-emerald-800">₹{item.avgPrice.toLocaleString()}</td>
                        <td className="p-4 text-center">
                          <span className={`px-2.5 py-0.5 rounded-lg text-[10px] font-bold ${
                            item.change.startsWith("+") ? "bg-emerald-50 text-emerald-700" :
                            item.change.startsWith("-") ? "bg-red-50 text-red-700" :
                            "bg-stone-50 text-stone-500"
                          }`}>
                            {item.change}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-16 text-center text-stone-400 text-xs">
                No matching mandi markets or crops found. Try broad searches like "Tomato", "Wheat", or "Maharashtra".
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
