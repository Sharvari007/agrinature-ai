import React, { useState, useEffect } from "react";
import CropPedia from "./components/CropPedia";
import SoilTester from "./components/SoilTester";
import WaterCalculator from "./components/WaterCalculator";
import DiseaseDetector from "./components/DiseaseDetector";
import MarketPrices from "./components/MarketPrices";
import GovernmentSchemes from "./components/GovernmentSchemes";
import ChatAssistant from "./components/ChatAssistant";
import SmartDashboard from "./components/SmartDashboard";
import { WeatherData } from "./types";

import {
  Sprout,
  User,
  Phone,
  Lock,
  ChevronRight,
  TrendingUp,
  MapPin,
  Compass,
  Droplets,
  Camera,
  BookOpen,
  HelpCircle,
  Award,
  Calendar,
  LogOut,
  Sun,
  CloudRain,
  Wind,
  Layers,
  CheckCircle,
  CloudSun,
  Activity,
  RefreshCw
} from "lucide-react";

export default function App() {
  // Login & Registration State
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    return localStorage.getItem("agri_logged") === "true";
  });
  const [fullName, setFullName] = useState<string>(() => {
    return localStorage.getItem("agri_user") || "";
  });
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>("");

  // Dashboard state
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [selectedState, setSelectedState] = useState<string>("Punjab");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(false);

  // Load weather when selectedState changes
  useEffect(() => {
    const fetchWeather = async () => {
      setWeatherLoading(true);
      try {
        const response = await fetch(`/api/weather?region=${selectedState}`);
        const data = await response.json();
        setWeather(data);
      } catch (err) {
        console.error("Failed to load weather:", err);
      } finally {
        setWeatherLoading(false);
      }
    };
    fetchWeather();
  }, [selectedState]);

  // Auth Handlers
  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName && isRegistering) {
      setAuthError("Please provide your full name.");
      return;
    }
    if (phoneNumber.length < 10) {
      setAuthError("Please enter a valid 10-digit Indian phone number.");
      return;
    }
    if (password.length < 4) {
      setAuthError("Password must be at least 4 characters.");
      return;
    }

    setAuthError("");
    if (isRegistering) {
      localStorage.setItem("agri_user", fullName);
      localStorage.setItem("agri_logged", "true");
      setIsLoggedIn(true);
    } else {
      // Mock login validation
      const storedName = localStorage.getItem("agri_user") || "Farmer Rohit";
      setFullName(storedName);
      localStorage.setItem("agri_user", storedName);
      localStorage.setItem("agri_logged", "true");
      setIsLoggedIn(true);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("agri_logged");
    setIsLoggedIn(false);
    setPhoneNumber("");
    setPassword("");
  };

  if (!isLoggedIn) {
    return (
      <div 
        id="login-page-container" 
        className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-cover bg-center"
        style={{
          backgroundImage: `linear-gradient(to bottom, rgba(5, 46, 22, 0.75), rgba(4, 47, 46, 0.85)), url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=1600')`
        }}
      >
        {/* Abstract leaf pattern overlays */}
        <div className="absolute top-0 left-0 -translate-x-12 -translate-y-12 w-64 h-64 rounded-full bg-emerald-500/20 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-0 translate-x-12 translate-y-12 w-80 h-80 rounded-full bg-lime-500/10 blur-3xl pointer-events-none" />

        {/* Floating leaf icon particles for nature theme */}
        <div className="absolute top-1/4 left-10 text-emerald-400/20 text-5xl select-none animate-pulse">🍃</div>
        <div className="absolute bottom-1/4 right-12 text-lime-400/25 text-6xl select-none animate-bounce" style={{ animationDuration: '6s' }}>🌱</div>
        <div className="absolute top-1/3 right-1/4 text-teal-400/20 text-4xl select-none animate-pulse" style={{ animationDuration: '4s' }}>🌾</div>

        {/* Login Form Frosted Card */}
        <div 
          id="auth-card" 
          className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-[36px] shadow-2xl p-8 flex flex-col gap-6 relative overflow-hidden text-white"
        >
          {/* Logo element */}
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-3xl shadow-lg shadow-emerald-500/20">
              🌱
            </div>
            <h1 className="font-sans font-extrabold text-2xl tracking-tight text-emerald-50 mt-1">AgriNature AI</h1>
            <p className="text-xs text-emerald-200/80 max-w-xs">
              Empowering Indian Farmers with Smart Organic Sowing and AI-powered Agronomy Diagnosis.
            </p>
          </div>

          {authError && (
            <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-xs text-red-100 font-semibold text-center">
              ⚠️ {authError}
            </div>
          )}

          <form onSubmit={handleAuthSubmit} className="flex flex-col gap-4">
            {isRegistering && (
              <div className="flex flex-col gap-1.5">
                <label className="text-[10px] uppercase font-bold text-emerald-200/70 tracking-wider">Full Name</label>
                <div className="relative">
                  <User className="absolute left-3.5 top-3 w-4.5 h-4.5 text-emerald-200/50" />
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 focus:border-emerald-400 rounded-2xl text-sm text-white placeholder:text-emerald-100/40 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all"
                  />
                </div>
              </div>
            )}

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-bold text-emerald-200/70 tracking-wider">Mobile Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-3 w-4.5 h-4.5 text-emerald-200/50" />
                <input
                  type="tel"
                  required
                  placeholder="Enter 10-digit number"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 focus:border-emerald-400 rounded-2xl text-sm text-white placeholder:text-emerald-100/40 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[10px] uppercase font-bold text-emerald-200/70 tracking-wider">Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3 w-4.5 h-4.5 text-emerald-200/50" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-white/5 border border-white/10 focus:border-emerald-400 rounded-2xl text-sm text-white placeholder:text-emerald-100/40 focus:outline-none focus:ring-4 focus:ring-emerald-500/10 transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 mt-2 bg-gradient-to-r from-emerald-400 to-teal-500 hover:from-emerald-500 hover:to-teal-600 text-stone-900 font-sans font-extrabold text-sm rounded-2xl shadow-lg shadow-emerald-400/10 flex items-center justify-center gap-1.5 transition-all active:scale-[0.98]"
            >
              {isRegistering ? "Create Farmer Profile" : "Access AgriNature Dashboard"}
              <ChevronRight className="w-4 h-4" />
            </button>
          </form>

          {/* Toggle buttons */}
          <div className="text-center">
            <button
              onClick={() => {
                setIsRegistering(!isRegistering);
                setAuthError("");
              }}
              className="text-xs text-emerald-300 hover:text-emerald-200 focus:outline-none focus:underline"
            >
              {isRegistering ? "Already registered? Login here" : "New to AgriNature? Register your farm here"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div 
      className="min-h-screen flex flex-col font-sans text-stone-800 bg-fixed bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(245, 248, 245, 0.94), rgba(240, 245, 241, 0.96)), url('https://images.unsplash.com/photo-1500937386664-56d159062255?auto=format&fit=crop&q=80&w=1600')`
      }}
    >
      {/* Visual Organic Nature Header banner */}
      <header 
        className="relative bg-cover bg-center text-white overflow-hidden py-10 px-6"
        style={{
          backgroundImage: `linear-gradient(to right, rgba(6, 78, 59, 0.9), rgba(11, 115, 92, 0.7)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=1200')`
        }}
      >
        <div className="absolute right-0 top-0 w-64 h-64 rounded-full bg-emerald-400/20 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-300 to-teal-400 flex items-center justify-center text-2xl shadow-md text-stone-900">
                🌱
              </div>
              <div>
                <h1 className="font-sans font-extrabold text-2xl tracking-tight text-emerald-50">AgriNature AI</h1>
                <p className="text-[11px] text-emerald-200/90 font-medium">Smart Agriculture Management System &bull; India</p>
              </div>
            </div>
            <p className="text-sm text-emerald-100/90 max-w-xl mt-3 leading-relaxed">
              Welcome, <strong className="text-white">{fullName}</strong>. Your dashboard incorporates soil analysis, weather-driven drip schedules, and expert agricultural advice.
            </p>
          </div>

          {/* Region selector & logout */}
          <div className="flex flex-wrap items-center gap-3.5">
            <div className="bg-white/10 backdrop-blur-md border border-white/10 p-1.5 rounded-2xl flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold text-emerald-200/90 pl-2">State Zone</span>
              <select
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="bg-stone-900/60 border border-emerald-500/30 text-white rounded-xl py-1 px-2.5 text-xs font-semibold focus:outline-none"
              >
                <option value="Punjab">Punjab (North)</option>
                <option value="Maharashtra">Maharashtra (West)</option>
                <option value="Karnataka">Karnataka (South)</option>
                <option value="Tamil Nadu">Tamil Nadu (Dry)</option>
              </select>
            </div>

            <button
              onClick={handleLogout}
              className="p-2.5 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/30 rounded-2xl text-rose-200 text-xs font-bold flex items-center gap-1.5 transition-all"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Primary navigation bar / Tabs Grid */}
      <nav className="bg-white border-b border-stone-200 sticky top-0 z-40 px-4">
        <div className="max-w-7xl mx-auto flex overflow-x-auto gap-2 py-3 scrollbar-none">
          {[
            { id: "dashboard", label: "Smart Dashboard", icon: <Activity className="w-4.5 h-4.5" /> },
            { id: "soil", label: "Soil Health Audit", icon: <Layers className="w-4.5 h-4.5" /> },
            { id: "crops", label: "Crops Dictionary", icon: <BookOpen className="w-4.5 h-4.5" /> },
            { id: "water", label: "Water Planner", icon: <Droplets className="w-4.5 h-4.5" /> },
            { id: "disease", label: "Disease & Pest AI", icon: <Camera className="w-4.5 h-4.5" /> },
            { id: "prices", label: "Mandi Market Board", icon: <TrendingUp className="w-4.5 h-4.5" /> },
            { id: "schemes", label: "Gov Schemes", icon: <Award className="w-4.5 h-4.5" /> },
            { id: "chat", label: "AI Farm Companion", icon: <HelpCircle className="w-4.5 h-4.5" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4.5 py-2.5 text-xs font-bold rounded-2xl flex items-center gap-2 shrink-0 transition-all ${
                activeTab === tab.id
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-700/10"
                  : "text-stone-600 hover:bg-stone-50"
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 flex flex-col gap-8">
        
        {/* Dynamic Weather Integration Banner (Always visible in Home / Dashboard mode, or can toggle state) */}
        {activeTab === "dashboard" && (
          <div id="weather-banner" className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-white/80 backdrop-blur-md p-6 rounded-[32px] border border-emerald-100 shadow-sm relative overflow-hidden">
            {/* Left Column: Live Conditions */}
            <div className="md:col-span-5 flex flex-col justify-between gap-4 border-r border-stone-100 pr-0 md:pr-6">
              <div>
                <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Meteorology Sync</span>
                <h3 className="font-sans font-bold text-lg text-emerald-950 mt-0.5 flex items-center gap-1.5">
                  <CloudSun className="w-5 h-5 text-emerald-600" />
                  Live Weather: {selectedState} Zone
                </h3>
              </div>

              {weatherLoading ? (
                <div className="py-6 flex items-center gap-2 text-stone-500">
                  <RefreshCw className="w-4 h-4 animate-spin text-emerald-600" />
                  Updating weather forecasts...
                </div>
              ) : weather ? (
                <div className="flex items-center gap-6 my-1">
                  <div className="w-16 h-16 rounded-3xl bg-amber-50 border border-amber-100 flex items-center justify-center text-4xl shadow-inner">
                    {weather.current.cond === "Sunny" && "☀️"}
                    {weather.current.cond === "Rainy" && "🌧️"}
                    {weather.current.cond === "Cloudy" && "☁️"}
                    {weather.current.cond === "Partly Cloudy" && "⛅"}
                    {weather.current.cond === "Dry & Sunny" && "☀️"}
                  </div>
                  <div>
                    <h4 className="text-3xl font-extrabold text-stone-850">
                      {weather.current.temp}°C
                    </h4>
                    <p className="text-xs font-bold text-emerald-800 mt-0.5 uppercase tracking-wide">
                      {weather.current.cond}
                    </p>
                  </div>
                </div>
              ) : null}

              {/* Specific micro attributes */}
              {!weatherLoading && weather && (
                <div className="grid grid-cols-3 gap-2 text-stone-600 text-xs font-semibold">
                  <div className="bg-stone-50 p-2 rounded-xl border border-stone-100 text-center">
                    <span className="text-[9px] uppercase text-stone-400 block font-normal">Humidity</span>
                    💧 {weather.current.humidity}%
                  </div>
                  <div className="bg-stone-50 p-2 rounded-xl border border-stone-100 text-center">
                    <span className="text-[9px] uppercase text-stone-400 block font-normal">Wind</span>
                    💨 {weather.current.wind} km/h
                  </div>
                  <div className="bg-stone-50 p-2 rounded-xl border border-stone-100 text-center">
                    <span className="text-[9px] uppercase text-stone-400 block font-normal">Rain Prob</span>
                    🌧️ {weather.current.rainProb}%
                  </div>
                </div>
              )}
            </div>

            {/* Middle Column: 7-day strip */}
            <div className="md:col-span-7 flex flex-col justify-between gap-4">
              <span className="text-[10px] uppercase font-bold text-stone-400 tracking-wider">7-Day Irrigation Forecast</span>
              
              {!weatherLoading && weather ? (
                <div className="grid grid-cols-7 gap-1.5 overflow-x-auto pb-1">
                  {weather.forecast.map((fc, i) => (
                    <div key={i} className="bg-stone-50 p-2 rounded-xl border border-stone-100 text-center flex flex-col items-center gap-1 min-w-[50px]">
                      <span className="text-[10px] font-semibold text-stone-500">{fc.day}</span>
                      <span className="text-base">
                        {fc.cond === "Sunny" && "☀️"}
                        {fc.cond === "Rainy" && "🌧️"}
                        {fc.cond === "Heavy Rain" && "🌧️"}
                        {fc.cond === "Cloudy" && "☁️"}
                        {fc.cond === "Partly Cloudy" && "⛅"}
                        {fc.cond === "Light Drizzle" && "🌦️"}
                        {fc.cond === "Thundershowers" && "⛈️"}
                      </span>
                      <span className="text-xs font-bold text-stone-850">{fc.temp}°C</span>
                      <span className="text-[8px] text-blue-500 font-bold">{fc.rainProb}%</span>
                    </div>
                  ))}
                </div>
              ) : null}

              {/* Weather farming recommendations */}
              {!weatherLoading && weather && (
                <div className="bg-emerald-50/30 p-3 rounded-2xl border border-emerald-100/50">
                  <p className="text-[10px] uppercase font-bold text-emerald-800 tracking-wider">🌾 Dynamic Weather Advisory</p>
                  <ul className="list-disc pl-4 mt-1 space-y-0.5 text-[11px] text-emerald-950">
                    {weather.recommendations.map((rec, i) => (
                      <li key={i}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab content switching wrapper */}
        <div id="tab-viewport-wrapper">
          {activeTab === "dashboard" && <SmartDashboard />}
          {activeTab === "soil" && <SoilTester />}
          {activeTab === "crops" && <CropPedia />}
          {activeTab === "water" && <WaterCalculator />}
          {activeTab === "disease" && <DiseaseDetector />}
          {activeTab === "prices" && <MarketPrices />}
          {activeTab === "schemes" && <GovernmentSchemes />}
          {activeTab === "chat" && <ChatAssistant />}
        </div>
      </main>

      {/* Simple, Humble visual credits footer */}
      <footer className="bg-stone-900 text-stone-400 py-8 px-6 text-center border-t border-stone-800 text-xs">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>&copy; 2026 AgriNature AI. Supporting organic farming and climate-resilient agriculture.</p>
          <div className="flex gap-4">
            <span className="hover:text-white transition-all pointer-events-none">Satyamev Jayate 🇮🇳</span>
            <span>&bull;</span>
            <span className="hover:text-white transition-all pointer-events-none">Empowering Rural India</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
