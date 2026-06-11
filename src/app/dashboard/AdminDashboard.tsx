"use client";
import { useState } from "react";
import {
  LayoutDashboard,
  ShoppingBag,
  TrendingUp,
  TrendingDown,
  Calendar,
  ArrowRight,
  Settings,
  Download,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { ProductTable, RecentOrder } from "./(components)";
import { statsData } from "@/src/data/mockData";

export default function AdminDashboard() {
  const [activeSidebarTab, setActiveSidebarTab] = useState<
    "dashboard" | "orders" | "products"
  >("dashboard");
  const router = useRouter();

  // Trigger downloading CSV mock
  const handleExport = () => {
    alert("Exporting transaction log to CSV.");
  };

  return (
    <div
      id="admin-page-root"
      className="min-h-screen bg-slate-50 flex flex-col lg:flex-row font-sans"
    >
      {/* Left sidebar */}
      <aside className="w-full lg:w-64 shrink-0 bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between pt-24 lg:pt-8 pb-6 px-4 z-30">
        <div>
          {/* Sidebar Top Heading */}
          <div className="px-4 mb-8 hidden lg:block">
            <h1 className="text-2xl font-bold font-headings text-slate-900 tracking-tight flex items-center">
              <span>Flow</span>
              <span className="text-teal-500">Cart</span>
            </h1>
          </div>

          {/* Sidebar Tabs Links */}
          <nav className="space-y-1.5 font-medium text-xs">
            <button
              onClick={() => setActiveSidebarTab("dashboard")}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${
                activeSidebarTab === "dashboard"
                  ? "bg-teal-500 text-white font-bold shadow-md shadow-teal-500/15"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <LayoutDashboard size={15} />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveSidebarTab("products")}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${
                activeSidebarTab === "products"
                  ? "bg-teal-500 text-white font-bold shadow-md shadow-teal-500/15"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <Settings size={15} />
              <span>Products</span>
            </button>
            <button
              onClick={() => setActiveSidebarTab("orders")}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all cursor-pointer ${
                activeSidebarTab === "orders"
                  ? "bg-teal-500 text-white font-bold shadow-md shadow-teal-500/15"
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              <ShoppingBag size={15} />
              <span>Orders</span>
            </button>
          </nav>
        </div>

        {/* Sidebar Bottom Profile card */}
        <div className=" border-t border-slate-100  p-2 flex flex-col space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-9 h-9 rounded-full bg-slate-950 text-white flex items-center justify-center font-bold font-headings text-xs uppercase border border-slate-800">
              DP
            </div>
            <div>
              <h4 className="text-xs font-bold text-slate-800 font-headings leading-none">
                Diwas Poudel
              </h4>
            </div>
          </div>

          <button
            onClick={() => router.push("/")}
            className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-slate-900 hover:bg-slate-950 text-white transition-all cursor-pointer shadow-sm"
          >
            <span>Exit</span>
            <ArrowRight size={12} />
          </button>
        </div>
      </aside>

      {/* Right main Container */}
      <main className="grow p-6 overflow-x-hidden">
        {activeSidebarTab === "dashboard" && (
          <>
            {/* Container Title bar */}
            <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-slate-200 gap-4">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold font-headings text-slate-900 tracking-tight">
                  Performance Overview
                </h2>
                <p className="text-xs text-slate-500 font-sans mt-1">
                  Insights and analytics for the current fiscal period.
                </p>
              </div>

              {/* Time range controller widget */}
              <div className="flex items-center space-x-3 self-start md:self-auto select-none text-xs">
                <div className="flex items-center space-x-1.5 px-3 py-2 bg-white rounded-xl border border-slate-200 text-slate-700 shadow-xs cursor-pointer hover:bg-slate-50">
                  <Calendar size={13} />
                  <span className="font-medium">Last 30 Days</span>
                </div>
                <button
                  onClick={handleExport}
                  className="p-2 bg-white border border-slate-200 rounded-xl text-slate-600 hover:text-slate-950 shadow-xs hover:bg-slate-50 cursor-pointer"
                  title="Export records"
                >
                  <Download size={13} />
                </button>
              </div>
            </div>
            {/*Stats highlight grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              {statsData.map((stat, index) => (
                <div
                  key={index}
                  className="bg-white border border-slate-100 p-6 rounded-2xl shadow-xs flex flex-col justify-between group hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-widest leading-none">
                      {stat.title}
                    </span>

                    <span
                      className={`inline-flex items-center space-x-0.5 text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        stat.trend === "up"
                          ? "text-emerald-500 bg-emerald-50"
                          : "text-rose-500 bg-rose-50"
                      }`}
                    >
                      {stat.trend === "up" ? (
                        <TrendingUp size={10} />
                      ) : (
                        <TrendingDown size={10} />
                      )}
                      <span>{stat.change}</span>
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline space-x-1">
                    <span className="text-2xl font-bold font-headings text-slate-950 tracking-tight">
                      {stat.value}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Sales Trends vs Top Stock Statuses and Recent Orders */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 mb-8">
              {/* Main Sales Trend Line Graph  */}
              <div className="lg:col-span-6 bg-white border border-slate-100 p-6 rounded-[20px] shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-sm font-bold text-slate-800 font-headings mb-0.5">
                        Sales Overview
                      </h3>
                      <p className="text-[10px] text-slate-400 font-sans">
                        Compare current season indices with historic baselines.
                      </p>
                    </div>

                    {/* Legends */}
                    <div className="flex items-center space-x-4 text-[10px] font-sans font-semibold">
                      <div className="flex items-center space-x-1.5 text-slate-800">
                        <span className="w-2.5 h-2.5 rounded-full bg-teal-500" />
                        <span>Current</span>
                      </div>
                      <div className="flex items-center space-x-1.5 text-slate-400">
                        <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
                        <span>Previous</span>
                      </div>
                    </div>
                  </div>

                  {/* Large high-fidelity double line SVG graph */}
                  <div className="w-full aspect-2/1 min-h-48 relative mt-4 select-none">
                    <svg
                      className="w-full h-full"
                      viewBox="0 0 300 120"
                      preserveAspectRatio="none"
                    >
                      {/* Grid lines guides */}
                      <line
                        x1="0"
                        y1="20"
                        x2="300"
                        y2="20"
                        stroke="#F1F5F9"
                        strokeWidth="0.7"
                      />
                      <line
                        x1="0"
                        y1="50"
                        x2="300"
                        y2="50"
                        stroke="#F1F5F9"
                        strokeWidth="0.7"
                      />
                      <line
                        x1="0"
                        y1="80"
                        x2="300"
                        y2="80"
                        stroke="#F1F5F9"
                        strokeWidth="0.7"
                      />
                      <line
                        x1="0"
                        y1="110"
                        x2="300"
                        y2="110"
                        stroke="#F1F5F9"
                        strokeWidth="1"
                      />

                      {/* Previous year dotted line graph */}
                      <path
                        d="M10,80 Q50,70 90,85 T170,55 T250,58 T300,48"
                        fill="none"
                        stroke="#94A3B8"
                        strokeWidth="1.5"
                        strokeDasharray="3,3"
                        strokeLinecap="round"
                      />

                      {/* Current season fluid solid vector line */}
                      <path
                        d="M10,105 Q50,60 90,80 T170,40 T250,66 T300,22"
                        fill="none"
                        stroke="#14B8A6"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                      {/* Fluid shading gradient fill under current curve */}
                      <path
                        d="M10,105 Q50,60 90,80 T170,40 T250,66 T300,22 L300,120 L10,120 Z"
                        fill="url(#tealGradient)"
                        fillOpacity="0.08"
                      />

                      <defs>
                        <linearGradient
                          id="tealGradient"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop offset="0%" stopColor="#14B8A6" />
                          <stop
                            offset="100%"
                            stopColor="#14B8A6"
                            stopOpacity="0"
                          />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* X-axis date metrics */}
                    <div className="absolute bottom-0 left-0 right-0 flex justify-between px-1 text-[8px] font-medium font-mono text-slate-400">
                      <span>SEP 01</span>
                      <span>SEP 10</span>
                      <span>SEP 20</span>
                      <span>OCT 01</span>
                      <span>OCT 10</span>
                      <span>OCT 20</span>
                      <span>OCT 30</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="lg:col-span-6 ">
                <RecentOrder />
              </div>
            </div>
          </>
        )}
        {activeSidebarTab === "products" && <ProductTable />}
        {activeSidebarTab === "orders" && <RecentOrder />}
      </main>
    </div>
  );
}
