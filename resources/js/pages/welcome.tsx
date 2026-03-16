"use client"; // Required if using Next.js App Router

import React from "react";
import LineChartComponent from "../components/LineChart";
import RadarChartComponent from "../components/radarchart";
import AreaChartComponent from "../components/ui/AreaChart";

// Reusable StatCard Component
interface StatCardProps {
  title: string;
  value: string;
  change: string;
  color?: "emerald" | "yellow";
  icon: string;
}

const StatCard = ({ title, value, change, color = "emerald", icon }: StatCardProps) => {
  const colorClass = color === "emerald" 
    ? "text-emerald-600 bg-emerald-50 border-emerald-100" 
    : "text-yellow-700 bg-yellow-50 border-yellow-100";
    
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-center gap-4 transition-transform hover:scale-[1.02]">
      <div className={`text-3xl p-4 rounded-xl border ${colorClass}`}>
        {icon}
      </div>
      <div>
        <p className="text-xs font-black text-stone-400 uppercase tracking-widest">{title}</p>
        <h4 className="text-2xl font-bold text-emerald-900">{value}</h4>
        <span className={`text-xs font-bold ${color === 'emerald' ? 'text-emerald-500' : 'text-yellow-600'}`}>
          {change}
        </span>
      </div>
    </div>
  );
};

export default function Welcome() {
  const handleDownload = () => {
    alert("Generating Regional Procurement Report...");
  };

  return (
    <div className="min-h-screen bg-stone-50 p-6 md:p-10 font-sans">
      {/* Header Section */}
      <div className="mb-8 border-l-8 border-yellow-400 pl-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-emerald-900 uppercase tracking-tight">
            NFA Procurement Dashboard
          </h1>
          <p className="text-emerald-700 font-medium">Regional Agricultural Monitoring & Data Analysis</p>
        </div>
        <div className="mt-4 md:mt-0">
          <button 
            onClick={handleDownload}
            className="bg-yellow-400 hover:bg-yellow-500 text-emerald-900 px-6 py-2 rounded-full font-bold transition shadow-md border-b-4 border-yellow-600 active:border-b-0 active:translate-y-[2px]"
          >
            Generate Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Total Palay Yield" value="45,200 MT" change="+12.5%" icon="🌾" />
        <StatCard title="Corn Procurement" value="12,840 MT" change="+5.2%" icon="🌽" />
        <StatCard title="Warehouse Capacity" value="88%" change="Critical" color="yellow" icon="🏠" />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-12 gap-6">
        
        {/* Main Area Chart */}
        <div className="col-span-12 lg:col-span-8 bg-white p-6 rounded-2xl shadow-sm border-t-4 border-emerald-500">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-emerald-800">Harvest Volume Trends</h3>
            <span className="text-xs font-bold bg-emerald-100 text-emerald-700 px-2 py-1 rounded">
              2025-2026 Season
            </span>
          </div>
          <div className="h-[350px] w-full">
            <AreaChartComponent />
          </div>
        </div>

        {/* Radar Chart */}
        <div className="col-span-12 lg:col-span-4 bg-white p-6 rounded-2xl shadow-sm border-t-4 border-yellow-400">
          <h3 className="text-lg font-bold text-emerald-800 mb-6">Regional Crop Diversity</h3>
          <div className="h-[350px] w-full">
            <RadarChartComponent />
          </div>
        </div>

        {/* Bottom Line Chart */}
        <div className="col-span-12 bg-white p-6 rounded-2xl shadow-sm border-b-4 border-emerald-600">
          <h3 className="text-lg font-bold text-emerald-800 mb-4">Price Stability vs. Yield</h3>
          <div className="h-[300px] w-full">
            <LineChartComponent />
          </div>
        </div>

      </div>
    </div>
  );
}