import React from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from "recharts";
import { TrendingUp, Award, Calendar, Activity, Zap, Droplets, Leaf } from "lucide-react";

export default function SmartDashboard() {
  // Weekly water usage chart data (liters)
  const waterData = [
    { name: "Mon", liters: 12400 },
    { name: "Tue", liters: 11800 },
    { name: "Wed", liters: 15400 },
    { name: "Thu", liters: 13200 },
    { name: "Fri", liters: 12000 },
    { name: "Sat", liters: 9500 },
    { name: "Sun", liters: 8000 }
  ];

  // Weather temperature trend over 7 days
  const tempData = [
    { day: "Mon", temp: 31, humidity: 55 },
    { day: "Tue", dayName: "Tue", temp: 33, humidity: 48 },
    { day: "Wed", dayName: "Wed", temp: 34, humidity: 45 },
    { day: "Thu", dayName: "Thu", temp: 30, humidity: 62 },
    { day: "Fri", dayName: "Fri", temp: 29, humidity: 80 },
    { day: "Sat", dayName: "Sat", temp: 31, humidity: 70 },
    { day: "Sun", dayName: "Sun", temp: 32, humidity: 65 }
  ];

  const cropProgress = [
    { name: "Rice (Kharif Sowing)", progress: 75, status: "Active Tillering", color: "bg-emerald-500", icon: "🌾" },
    { name: "Sugarcane (Intercrop)", progress: 40, status: "Formative Stage", color: "bg-teal-500", icon: "🎋" },
    { name: "Banana (Grade G9)", progress: 92, status: "Maturity / Harvest Sizing", color: "bg-yellow-500", icon: "🍌" }
  ];

  const calendarEvents = [
    { date: "June 28", task: "Basal Organic Manuring", crop: "Rice", done: true, priority: "High" },
    { date: "June 30", task: "Soil moisture audit (Drip check)", crop: "Sugarcane", done: false, priority: "Medium" },
    { date: "July 02", task: "Preventative Neem Oil application", crop: "Banana", done: false, priority: "High" },
    { date: "July 05", task: "Harvesting first block of bunch trees", crop: "Banana", done: false, priority: "Critical" }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="smart-dashboard-section">
      {/* Soil Health Bento Card */}
      <div className="lg:col-span-4 bg-white/80 backdrop-blur-md p-5 rounded-3xl border border-emerald-100 shadow-sm flex flex-col justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Soil Diagnostics</span>
          <h4 className="font-sans font-bold text-lg text-emerald-950 mt-0.5">Farm Soil Summary</h4>
        </div>
        
        {/* Dynamic score dial */}
        <div className="flex items-center gap-5 my-2">
          <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
            {/* outer ring */}
            <div className="absolute inset-0 border-4 border-emerald-100 rounded-full" />
            <div className="absolute inset-0 border-4 border-emerald-600 rounded-full border-t-transparent border-r-transparent animate-spin-slow" />
            <div className="w-18 h-18 rounded-full bg-emerald-50 flex flex-col items-center justify-center shadow-inner">
              <span className="text-2xl font-extrabold text-emerald-800">82</span>
              <span className="text-[8px] font-bold text-stone-400 uppercase">Optimal</span>
            </div>
          </div>
          <div>
            <p className="text-xs font-bold text-stone-850">Healthy Organic Level</p>
            <p className="text-[11px] text-stone-500 mt-0.5 leading-relaxed">
              Nitrogen & Potassium ratios are steady. Soil pH is ideal at 6.3. Slight phosphorus supplement recommended.
            </p>
          </div>
        </div>

        <div className="border-t border-stone-100/50 pt-3 flex justify-between text-[11px] text-stone-500">
          <span>Organic Carbon: <strong className="text-stone-700">0.58%</strong></span>
          <span>EC: <strong className="text-stone-700">1.2 dS/m</strong></span>
        </div>
      </div>

      {/* Water usage statistics graph */}
      <div className="lg:col-span-8 bg-white/80 backdrop-blur-md p-5 rounded-3xl border border-emerald-100 shadow-sm flex flex-col justify-between gap-3 min-h-[220px]">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Irrigation Analytics</span>
            <h4 className="font-sans font-bold text-base text-stone-850">Liters Applied (Weekly)</h4>
          </div>
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100/50 px-2.5 py-0.5 rounded-full">
            Drip Enabled
          </span>
        </div>

        {/* Bar Chart */}
        <div className="w-full h-44 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={waterData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f3f5" />
              <XAxis dataKey="name" stroke="#868e96" fontSize={10} tickLine={false} />
              <YAxis stroke="#868e96" fontSize={10} tickLine={false} />
              <Tooltip cursor={{ fill: '#f8f9fa' }} />
              <Bar dataKey="liters" fill="#059669" radius={[4, 4, 0, 0]} barSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Temperature and humidity graph */}
      <div className="lg:col-span-8 bg-white/80 backdrop-blur-md p-5 rounded-3xl border border-emerald-100 shadow-sm flex flex-col justify-between gap-3 min-h-[220px]">
        <div className="flex justify-between items-center">
          <div>
            <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Atmospheric Trends</span>
            <h4 className="font-sans font-bold text-base text-stone-850">Weather & Relative Humidity</h4>
          </div>
          <span className="text-[10px] text-stone-500">Punjab, North India</span>
        </div>

        {/* Line Chart */}
        <div className="w-full h-44 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={tempData} margin={{ top: 5, right: 15, left: -20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f3f5" />
              <XAxis dataKey="day" stroke="#868e96" fontSize={10} tickLine={false} />
              <YAxis stroke="#868e96" fontSize={10} tickLine={false} />
              <Tooltip />
              <Line type="monotone" dataKey="temp" stroke="#e03131" strokeWidth={2} name="Temp (°C)" dot={{ r: 3 }} />
              <Line type="monotone" dataKey="humidity" stroke="#1c7ed6" strokeWidth={2} name="Humidity (%)" dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Crop Progress Trackers */}
      <div className="lg:col-span-4 bg-white/80 backdrop-blur-md p-5 rounded-3xl border border-emerald-100 shadow-sm flex flex-col justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-bold text-stone-400 block tracking-wider">Crop Schedules</span>
          <h4 className="font-sans font-bold text-base text-stone-850">Harvest Milestones</h4>
        </div>

        <div className="flex flex-col gap-3.5 my-1">
          {cropProgress.map((crop, i) => (
            <div key={i} className="flex flex-col gap-1.5">
              <div className="flex justify-between items-center text-xs">
                <span className="font-semibold text-stone-700 flex items-center gap-1.5">
                  <span>{crop.icon}</span> {crop.name}
                </span>
                <span className="font-bold text-emerald-800">{crop.progress}%</span>
              </div>
              <div className="w-full h-2 bg-stone-100 rounded-full overflow-hidden">
                <div className={`h-full ${crop.color} rounded-full transition-all`} style={{ width: `${crop.progress}%` }} />
              </div>
              <span className="text-[9px] font-bold text-stone-400 block uppercase">Phase: {crop.status}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Farming Activities Calendar */}
      <div className="lg:col-span-12 bg-white/80 backdrop-blur-md p-5 rounded-3xl border border-emerald-100 shadow-sm flex flex-col gap-4">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-5 h-5 text-emerald-600" />
          <h4 className="font-sans font-bold text-base text-stone-850">Farm Activity Log & Calendar</h4>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {calendarEvents.map((evt, i) => (
            <div key={i} className="bg-stone-50/55 p-4 rounded-2xl border border-stone-100 flex flex-col justify-between gap-3 relative hover:border-emerald-200 transition-all">
              <div>
                <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-md">
                  {evt.date}
                </span>
                <p className="text-xs font-bold text-stone-800 mt-2.5">{evt.task}</p>
                <p className="text-[10px] text-stone-500 mt-0.5">Crop: {evt.crop}</p>
              </div>

              <div className="flex justify-between items-center pt-2 border-t border-stone-100/50">
                <span className={`text-[8px] font-extrabold uppercase px-1.5 py-0.5 rounded ${
                  evt.priority === "Critical" ? "bg-red-100 text-red-800" :
                  evt.priority === "High" ? "bg-orange-100 text-orange-800" :
                  "bg-blue-100 text-blue-800"
                }`}>
                  {evt.priority} Priority
                </span>
                <span className={`text-[10px] font-bold ${evt.done ? "text-emerald-600" : "text-amber-600"}`}>
                  {evt.done ? "✓ Completed" : "⏳ Pending"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
