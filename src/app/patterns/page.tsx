"use client";

import React, { useEffect } from "react";
import { useWellnessStore } from "@/hooks/use-wellness-store";
import { 
  TrendingUp, 
  Sparkles, 
  Activity, 
  Brain, 
  Calendar, 
  HelpCircle,
  RefreshCw,
  CheckCircle,
  AlertCircle
} from "lucide-react";

const TRIGGER_LABELS = {
  examPressure: { label: "Exam Pressure", desc: "Mock test scores, syllabus vastness, competition pressure", color: "bg-rose-500" },
  fearOfFailure: { label: "Fear of Failure", desc: "Anxiety about ranks, selection ratios, career backup plans", color: "bg-amber-500" },
  familyExpectations: { label: "Family Expectations", desc: "Parental pressure, financial sacrifices, family pride", color: "bg-purple-500" },
  timeManagement: { label: "Time Management", desc: "Syllabus backlog, revision planning, daily scheduling conflicts", color: "bg-blue-500" },
  lackOfConfidence: { label: "Lack of Confidence", desc: "Self-doubt, feeling behind peers, negative self-talk", color: "bg-teal-500" },
};

export default function PatternsPage() {
  const { 
    entries, 
    patterns, 
    isAnalyzingPatterns, 
    refreshStressPatterns, 
    profile,
    isMounted 
  } = useWellnessStore();

  useEffect(() => {
    if (isMounted && entries.length >= 2 && !patterns) {
      refreshStressPatterns();
    }
  }, [entries.length, isMounted]);

  if (!isMounted) return null;

  const hasEnoughEntries = entries.length >= 2;

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header Panel */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="bg-teal-500/10 p-2 rounded-2xl text-teal-600 dark:text-teal-400">
            <TrendingUp className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-800 dark:text-white tracking-tight">
              Stress Pattern Detection
            </h2>
            <p className="text-xs text-slate-400 font-semibold tracking-wider uppercase mt-0.5">
              Identify and manage academic stressors
            </p>
          </div>
        </div>

        {hasEnoughEntries && (
          <button
            onClick={refreshStressPatterns}
            disabled={isAnalyzingPatterns}
            className="flex items-center justify-center gap-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850 font-bold py-2.5 px-5 rounded-2xl transition-all text-xs disabled:opacity-50 cursor-pointer shadow-sm"
          >
            <RefreshCw className={`w-4 h-4 text-teal-500 ${isAnalyzingPatterns ? "animate-spin" : ""}`} />
            {isAnalyzingPatterns ? "Analyzing Journals..." : "Recalculate Stress Patterns"}
          </button>
        )}
      </section>

      {!hasEnoughEntries ? (
        /* Not Enough Entries State */
        <section className="glass p-8 rounded-3xl border border-slate-200/40 dark:border-slate-800/40 text-center max-w-md mx-auto space-y-4">
          <div className="bg-amber-500/10 p-4 rounded-3xl text-amber-500 w-16 h-16 flex items-center justify-center mx-auto">
            <AlertCircle className="w-8 h-8" />
          </div>
          <h3 className="text-base font-extrabold text-slate-800 dark:text-white tracking-tight">
            Stress Patterns Locked
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto font-medium">
            We need at least **2 journal entries** in your history to run trigger analyses and find patterns.
          </p>
          <div className="pt-2">
            <span className="text-[10px] text-teal-600 dark:text-teal-400 font-bold tracking-widest uppercase">
              Current entries: {entries.length} / 2
            </span>
          </div>
        </section>
      ) : (
        /* Patterns Visualization & Summary */
        <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
          {/* Stress Trigger Indicators (Left / Col 3) */}
          <section className="md:col-span-3 glass p-6 rounded-3xl border border-slate-200/40 dark:border-slate-800/40 space-y-6 shadow-sm">
            <div>
              <h3 className="font-extrabold text-sm text-slate-800 dark:text-white tracking-tight">
                Stress Trigger Strengths
              </h3>
              <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase mt-0.5">
                Relative influence based on journal text
              </p>
            </div>

            <div className="space-y-5">
              {isAnalyzingPatterns && !patterns ? (
                /* Loading State Skeletons */
                [1, 2, 3, 4, 5].map((i) => (
                  <div key={i} className="space-y-2 animate-pulse">
                    <div className="flex justify-between">
                      <div className="h-3 w-1/3 bg-slate-200 dark:bg-slate-800 rounded" />
                      <div className="h-3 w-10 bg-slate-200 dark:bg-slate-800 rounded" />
                    </div>
                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-850 rounded-full" />
                  </div>
                ))
              ) : patterns ? (
                /* Actual Trigger Bars */
                (Object.keys(patterns.triggers) as Array<keyof typeof TRIGGER_LABELS>).map((key) => {
                  const score = patterns.triggers[key] ?? 30;
                  const label = TRIGGER_LABELS[key];
                  return (
                    <div key={key} className="space-y-1.5 hover:scale-[1.01] transition-all duration-200">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <div>
                          <span className="text-slate-800 dark:text-slate-200 font-bold">{label.label}</span>
                          <p className="text-[9px] text-slate-400 font-medium">{label.desc}</p>
                        </div>
                        <span className="font-extrabold text-slate-700 dark:text-slate-350">{score}%</span>
                      </div>
                      
                      {/* Bar Gauge */}
                      <div className="w-full bg-slate-100 dark:bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-200/20 dark:border-slate-800/30">
                        <div
                          className={`h-full rounded-full transition-all duration-700 ${label.color}`}
                          style={{ width: `${score}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8">
                  <RefreshCw className="w-8 h-8 text-teal-200 dark:text-teal-900 mx-auto animate-spin" />
                  <p className="text-xs text-slate-450 dark:text-slate-400 mt-2 font-medium">Calculating stress triggers...</p>
                </div>
              )}
            </div>
          </section>

          {/* AI Patterns Report (Right / Col 2) */}
          <section className="md:col-span-2 space-y-6">
            {/* Overview Summary */}
            <div className="glass p-6 rounded-3xl border border-slate-200/40 dark:border-slate-800/40 space-y-4 shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1.5 text-teal-600 dark:text-teal-400 mb-3">
                  <Sparkles className="w-4 h-4 animate-pulse" />
                  <span className="text-[10px] font-extrabold uppercase tracking-wider">AI Stress Summary</span>
                </div>
                
                {isAnalyzingPatterns && !patterns ? (
                  <div className="space-y-2 animate-pulse">
                    <div className="h-3 w-full bg-slate-200 dark:bg-slate-850 rounded" />
                    <div className="h-3 w-5/6 bg-slate-200 dark:bg-slate-850 rounded" />
                    <div className="h-3 w-4/5 bg-slate-200 dark:bg-slate-850 rounded" />
                  </div>
                ) : patterns ? (
                  <p className="text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                    {patterns.summary}
                  </p>
                ) : (
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">
                    Write entries in your daily journal to get an overall summary analysis of what is driving stress.
                  </p>
                )}
              </div>

              {patterns?.lastAnalyzed && (
                <div className="flex items-center gap-1 text-[9px] text-slate-400 font-semibold border-t border-slate-100 dark:border-slate-850 pt-3 mt-4">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Last analyzed: {patterns.lastAnalyzed}</span>
                </div>
              )}
            </div>

            {/* AI Coping Strategies */}
            <div className="glass p-6 rounded-3xl border border-slate-200/40 dark:border-slate-800/40 space-y-4 shadow-sm">
              <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                <Brain className="w-4 h-4 animate-pulse" />
                <span className="text-[10px] font-extrabold uppercase tracking-wider">Recommended Strategies</span>
              </div>

              <div className="space-y-3">
                {isAnalyzingPatterns && !patterns ? (
                  [1, 2, 3].map((i) => (
                    <div key={i} className="flex gap-2 animate-pulse">
                      <div className="w-4 h-4 bg-slate-200 dark:bg-slate-850 rounded-full shrink-0" />
                      <div className="h-3 w-5/6 bg-slate-200 dark:bg-slate-850 rounded" />
                    </div>
                  ))
                ) : patterns?.strategies ? (
                  patterns.strategies.map((strategy, idx) => (
                    <div key={idx} className="flex gap-2.5 items-start">
                      <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <p className="text-xs text-slate-650 dark:text-slate-350 leading-relaxed font-medium">
                        {strategy}
                      </p>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 leading-relaxed font-medium">
                    Specific, exam-focused coping strategies will be recommended here.
                  </p>
                )}
              </div>
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
