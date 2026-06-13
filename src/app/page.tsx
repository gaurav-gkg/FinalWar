"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useWellnessStore } from "@/hooks/use-wellness-store";
import { 
  Smile, 
  Frown, 
  Brain, 
  Activity, 
  Sparkles, 
  BookOpen, 
  MessageSquare, 
  Wind, 
  TrendingUp, 
  ArrowRight,
  Heart,
  Calendar,
  AlertCircle
} from "lucide-react";

// Mood Config Mapping
const MOOD_CONFIG = {
  Happy: { emoji: "😊", color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200" },
  Neutral: { emoji: "😐", color: "text-slate-500 bg-slate-50 dark:bg-slate-900/40 border-slate-200" },
  Stressed: { emoji: "😫", color: "text-amber-500 bg-amber-50 dark:bg-amber-950/40 border-amber-200" },
  Anxious: { emoji: "😰", color: "text-purple-500 bg-purple-50 dark:bg-purple-950/40 border-purple-200" },
  Motivated: { emoji: "🚀", color: "text-teal-500 bg-teal-50 dark:bg-teal-950/40 border-teal-200" },
  "Burned Out": { emoji: "🔥", color: "text-rose-500 bg-rose-50 dark:bg-rose-950/40 border-rose-200" },
};

export default function DashboardPage() {
  const { entries, profile, isMounted, refreshStressPatterns, patterns } = useWellnessStore();
  const [activeChartTab, setActiveChartTab] = useState<"stress" | "motivation">("stress");

  // Re-run trigger calculations if there are new entries
  useEffect(() => {
    if (isMounted && entries.length >= 2) {
      refreshStressPatterns();
    }
  }, [entries.length, isMounted]);

  if (!isMounted) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] gap-3">
        <div className="w-12 h-12 rounded-full border-4 border-teal-200 border-t-teal-500 animate-spin" />
        <p className="text-sm text-slate-400 font-medium">Aligning your peaceful space...</p>
      </div>
    );
  }

  // Derived statistics
  const latestEntry = entries[0];
  const totalLogs = entries.length;
  
  // Stats from the latest AI analysis
  const latestAnalysis = latestEntry?.analysis;
  const currentStress = latestAnalysis?.stressLevel ?? null;
  const currentMotivation = latestAnalysis?.motivationLevel ?? null;
  const currentBurnout = latestAnalysis?.burnoutRisk ?? "Unknown";

  // Last 7 entries for trend analysis (oldest first for graphing)
  const recentEntries = [...entries.slice(0, 7)].reverse();

  // Helper to generate SVG coordinates for the line chart
  const getSvgPoints = (dataKey: "stressLevel" | "motivationLevel") => {
    if (recentEntries.length < 2) return "";
    const width = 600;
    const height = 180;
    const padding = 20;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;

    return recentEntries
      .map((entry, idx) => {
        const val = entry.analysis?.[dataKey] ?? (entry.mood === "Happy" || entry.mood === "Motivated" ? 8 : 4);
        const x = padding + (idx * chartWidth) / (recentEntries.length - 1);
        const y = padding + chartHeight - (val * chartHeight) / 10;
        return `${x},${y}`;
      })
      .join(" ");
  };

  const svgPoints = getSvgPoints(activeChartTab === "stress" ? "stressLevel" : "motivationLevel");

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Welcome Banner */}
      <section className="bg-gradient-to-r from-teal-500/10 via-emerald-500/5 to-transparent p-6 md:p-8 rounded-3xl border border-teal-100/50 dark:border-slate-800/50 flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400 bg-teal-50 dark:bg-teal-950/50 px-3 py-1 rounded-full">
            Target Exam: {profile.examType}
          </span>
          <h2 className="text-2xl md:text-3xl font-extrabold text-slate-800 dark:text-white tracking-tight mt-3">
            Keep growing, {profile.name}!
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1 max-w-xl text-sm leading-relaxed">
            Exam prep is a marathon, not a sprint. We are here to help you monitor your fatigue, log your small wins, and protect your mental health.
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <Link
            href="/journal"
            className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-bold py-3 px-6 rounded-2xl shadow-md shadow-teal-500/10 transition-all text-xs"
          >
            <BookOpen className="w-4 h-4" />
            Write Journal
          </Link>
          <Link
            href="/coach"
            className="flex items-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-850 font-bold py-3 px-6 rounded-2xl transition-all text-xs"
          >
            <MessageSquare className="w-4 h-4 text-teal-500" />
            Talk to Coach
          </Link>
        </div>
      </section>

      {/* Quick Stats Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Latest Mood */}
        <div className="glass p-5 rounded-3xl flex flex-col justify-between min-h-[140px] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Today's Mood</span>
            <Smile className="w-5 h-5 text-teal-500" />
          </div>
          {latestEntry ? (
            <div className="flex items-center gap-3 mt-4">
              <span className="text-3xl">{MOOD_CONFIG[latestEntry.mood]?.emoji}</span>
              <div>
                <h4 className="font-extrabold text-base text-slate-800 dark:text-slate-200">
                  {latestEntry.mood}
                </h4>
                <p className="text-[10px] text-slate-400 font-semibold uppercase">
                  {new Date(latestEntry.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-sm text-slate-400 font-medium mt-4">No entry today. Let's record one!</p>
          )}
        </div>

        {/* Stress Level */}
        <div className="glass p-5 rounded-3xl flex flex-col justify-between min-h-[140px] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Stress Level</span>
            <Activity className="w-5 h-5 text-rose-500" />
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-slate-800 dark:text-white">
                {currentStress !== null ? `${currentStress}` : "—"}
              </span>
              <span className="text-xs text-slate-400">/ 10</span>
            </div>
            {currentStress !== null && (
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                  className={`h-full rounded-full transition-all duration-500 ${
                    currentStress >= 7 ? "bg-rose-500" : currentStress >= 4 ? "bg-amber-500" : "bg-emerald-500"
                  }`} 
                  style={{ width: `${currentStress * 10}%` }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Motivation Level */}
        <div className="glass p-5 rounded-3xl flex flex-col justify-between min-h-[140px] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Motivation</span>
            <Sparkles className="w-5 h-5 text-amber-500" />
          </div>
          <div className="mt-4">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-slate-800 dark:text-white">
                {currentMotivation !== null ? `${currentMotivation}` : "—"}
              </span>
              <span className="text-xs text-slate-400">/ 10</span>
            </div>
            {currentMotivation !== null && (
              <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full mt-2 overflow-hidden">
                <div 
                  className="h-full rounded-full bg-amber-500 transition-all duration-500" 
                  style={{ width: `${currentMotivation * 10}%` }}
                />
              </div>
            )}
          </div>
        </div>

        {/* Burnout Risk */}
        <div className="glass p-5 rounded-3xl flex flex-col justify-between min-h-[140px] shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Burnout Risk</span>
            <Heart className="w-5 h-5 text-rose-400" />
          </div>
          <div className="mt-4">
            <span 
              className={`inline-block px-3 py-1.5 rounded-xl text-xs font-extrabold ${
                currentBurnout === "High" 
                  ? "bg-rose-50 dark:bg-rose-950/40 text-rose-500 border border-rose-100 dark:border-rose-950" 
                  : currentBurnout === "Moderate" 
                  ? "bg-amber-50 dark:bg-amber-950/40 text-amber-500 border border-amber-100 dark:border-amber-950" 
                  : "bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 border border-emerald-100 dark:border-emerald-950"
              }`}
            >
              {currentBurnout === "Unknown" ? "No Logs" : currentBurnout}
            </span>
            <p className="text-[10px] text-slate-400 font-semibold uppercase mt-2">
              Based on recent mood entries
            </p>
          </div>
        </div>
      </section>

      {/* Main Core Section: Chart & AI Insights */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* SVG Curve Trend Chart */}
        <div className="glass p-6 rounded-3xl lg:col-span-2 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-200">
                Wellness Metrics Trend
              </h3>
            </div>
            
            <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-xl border border-slate-200/40 dark:border-slate-800/40">
              <button
                onClick={() => setActiveChartTab("stress")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeChartTab === "stress"
                    ? "bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                }`}
              >
                Stress
              </button>
              <button
                onClick={() => setActiveChartTab("motivation")}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  activeChartTab === "motivation"
                    ? "bg-white dark:bg-slate-900 text-teal-600 dark:text-teal-400 shadow-sm"
                    : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                }`}
              >
                Motivation
              </button>
            </div>
          </div>

          {totalLogs >= 2 ? (
            <div className="w-full">
              {/* Responsive SVG Container */}
              <div className="w-full h-48 relative">
                <svg viewBox="0 0 600 180" className="w-full h-full overflow-visible">
                  {/* Grids */}
                  <line x1="20" y1="20" x2="580" y2="20" stroke="rgba(148, 163, 184, 0.1)" strokeDasharray="4" />
                  <line x1="20" y1="65" x2="580" y2="65" stroke="rgba(148, 163, 184, 0.1)" strokeDasharray="4" />
                  <line x1="20" y1="110" x2="580" y2="110" stroke="rgba(148, 163, 184, 0.1)" strokeDasharray="4" />
                  <line x1="20" y1="160" x2="580" y2="160" stroke="rgba(148, 163, 184, 0.1)" strokeDasharray="4" />

                  {/* Gradient definition */}
                  <defs>
                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor={activeChartTab === "stress" ? "#f43f5e" : "#eab308"} stopOpacity="0.2" />
                      <stop offset="100%" stopColor={activeChartTab === "stress" ? "#f43f5e" : "#eab308"} stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Shaded Area underneath the line */}
                  {svgPoints && (
                    <path
                      d={`M ${svgPoints.split(" ")[0].split(",")[0]},160 L ${svgPoints} L ${
                        svgPoints.split(" ")[recentEntries.length - 1].split(",")[0]
                      },160 Z`}
                      fill="url(#chartGradient)"
                    />
                  )}

                  {/* Polyline Curve */}
                  <polyline
                    fill="none"
                    stroke={activeChartTab === "stress" ? "#f43f5e" : "#eab308"}
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={svgPoints}
                    className="transition-all duration-300"
                  />

                  {/* Data Dots */}
                  {recentEntries.map((entry, idx) => {
                    const val = entry.analysis?.[activeChartTab === "stress" ? "stressLevel" : "motivationLevel"] ?? 5;
                    const x = 20 + (idx * 560) / (recentEntries.length - 1);
                    const y = 20 + 140 - (val * 140) / 10;
                    return (
                      <g key={entry.id} className="group cursor-pointer">
                        <circle
                          cx={x}
                          cy={y}
                          r="5"
                          className={`fill-white stroke-2 transition-all duration-300 hover:r-7 ${
                            activeChartTab === "stress" ? "stroke-rose-500" : "stroke-amber-500"
                          }`}
                        />
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* X Axis Labels */}
              <div className="flex justify-between px-5 mt-4 text-[10px] text-slate-400 font-bold tracking-wider">
                {recentEntries.map((entry) => (
                  <span key={entry.id}>
                    {new Date(entry.date).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center py-12 text-center">
              <Calendar className="w-10 h-10 text-teal-200 dark:text-teal-900 mb-2" />
              <h4 className="text-sm font-bold text-slate-600 dark:text-slate-400">Not Enough Data</h4>
              <p className="text-xs text-slate-400 max-w-xs mt-1">
                Log your thoughts for at least 2 days to visualize your stress and motivation trends.
              </p>
            </div>
          )}
        </div>

        {/* AI Coping Insights */}
        <div className="glass p-6 rounded-3xl shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" />
              <h3 className="font-extrabold text-base text-slate-800 dark:text-slate-200">
                Personalized AI Insights
              </h3>
            </div>
            
            <div className="space-y-4">
              {latestEntry?.analysis ? (
                <div className="space-y-3">
                  <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-850">
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider mb-1">
                      Mood Assessment
                    </p>
                    <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-medium">
                      {latestEntry.analysis.explanation}
                    </p>
                  </div>
                  
                  <div className="bg-teal-50/50 dark:bg-teal-950/20 p-4 rounded-2xl border border-teal-100/50 dark:border-teal-950">
                    <p className="text-xs text-teal-600 dark:text-teal-400 font-bold uppercase tracking-wider mb-1">
                      Recommendation
                    </p>
                    <p className="text-xs text-teal-700 dark:text-teal-300 leading-relaxed font-medium">
                      {latestEntry.analysis.wellnessTip}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-50 dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-850 text-center">
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                    "The secret of getting ahead is getting started. Focus on today, and take one step at a time."
                  </p>
                  <p className="text-[10px] text-teal-600 dark:text-teal-400 font-bold tracking-widest uppercase mt-3">
                    Daily Encouragement
                  </p>
                </div>
              )}

              {/* Stress triggers pattern hint */}
              {patterns && (
                <div className="border-t border-slate-100 dark:border-slate-850 pt-4">
                  <h4 className="text-xs font-bold text-slate-450 uppercase tracking-wider mb-2">
                    Primary Stress Source
                  </h4>
                  <p className="text-xs text-slate-550 dark:text-slate-400 leading-normal font-medium">
                    {patterns.summary}
                  </p>
                  <Link
                    href="/patterns"
                    className="inline-flex items-center gap-1 text-xs text-teal-600 hover:text-teal-700 font-bold mt-2"
                  >
                    View detailed triggers
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              )}
            </div>
          </div>

          <div className="mt-6 border-t border-slate-100 dark:border-slate-850 pt-4">
            <Link
              href="/recommendations"
              className="flex items-center justify-between p-3 rounded-2xl bg-teal-500/10 hover:bg-teal-500/20 border border-teal-200/20 dark:border-teal-900/20 text-teal-700 dark:text-teal-300 font-bold text-xs transition-all"
            >
              <span className="flex items-center gap-2">
                <Wind className="w-4 h-4" />
                Need a study break? Try breathing
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Safety Guideline Alert Block */}
      <section className="bg-amber-500/5 dark:bg-amber-500/10 border border-amber-250/20 dark:border-amber-900/30 rounded-3xl p-5 flex gap-4 items-start shadow-sm">
        <AlertCircle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <h4 className="text-xs font-extrabold text-amber-700 dark:text-amber-400 uppercase tracking-wider">
            Wellness Guidance Reminder
          </h4>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium mt-1">
            AspirantMind provides emotional support and mindfulness tips, but is not a substitute for clinical therapy or medical diagnostics. If you are experiencing severe academic burnout, sleep issues, or emotional distress, please reach out to professional student guidance counselors or call a national support helpline immediately.
          </p>
        </div>
      </section>
    </div>
  );
}
