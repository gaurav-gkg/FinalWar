"use client";

import React, { useState } from "react";
import { useWellnessStore, JournalEntry } from "@/hooks/use-wellness-store";
import { 
  BookOpen, 
  Trash2, 
  Sparkles, 
  Activity, 
  Calendar,
  AlertCircle,
  Clock,
  ChevronRight
} from "lucide-react";

// Mood Config Mapping
const MOODS: { mood: JournalEntry["mood"]; emoji: string; label: string; desc: string; color: string; border: string; activeColor: string }[] = [
  { mood: "Motivated", emoji: "🚀", label: "Motivated", desc: "Ready to focus & solve mock tests", color: "text-teal-600 bg-teal-50 dark:bg-teal-950/20", border: "border-teal-200 dark:border-teal-900/40", activeColor: "ring-2 ring-teal-500 bg-teal-500 text-white" },
  { mood: "Happy", emoji: "😊", label: "Happy", desc: "Feel good, revision went well today", color: "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/20", border: "border-emerald-200 dark:border-emerald-900/40", activeColor: "ring-2 ring-emerald-500 bg-emerald-500 text-white" },
  { mood: "Neutral", emoji: "😐", label: "Neutral", desc: "Just another steady day of prep", color: "text-slate-600 bg-slate-50 dark:bg-slate-900/20", border: "border-slate-200 dark:border-slate-800", activeColor: "ring-2 ring-slate-500 bg-slate-500 text-white" },
  { mood: "Anxious", emoji: "😰", label: "Anxious", desc: "Feeling exam panic or mock score worry", color: "text-purple-600 bg-purple-50 dark:bg-purple-950/20", border: "border-purple-200 dark:border-purple-900/40", activeColor: "ring-2 ring-purple-500 bg-purple-500 text-white" },
  { mood: "Stressed", emoji: "😫", label: "Stressed", desc: "Syllabus pressure or backlog fatigue", color: "text-amber-600 bg-amber-50 dark:bg-amber-950/20", border: "border-amber-200 dark:border-amber-900/40", activeColor: "ring-2 ring-amber-500 bg-amber-500 text-white" },
  { mood: "Burned Out", emoji: "🔥", label: "Burned Out", desc: "Exhausted, can't concentrate at all", color: "text-rose-600 bg-rose-50 dark:bg-rose-950/20", border: "border-rose-200 dark:border-rose-900/40", activeColor: "ring-2 ring-rose-500 bg-rose-500 text-white" },
];

export default function JournalPage() {
  const { entries, addEntry, deleteEntry, isAnalyzingEntry, isMounted } = useWellnessStore();
  const [selectedMood, setSelectedMood] = useState<JournalEntry["mood"] | null>(null);
  const [entryText, setEntryText] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMood || !entryText.trim()) return;

    setSubmitting(true);
    try {
      await addEntry(selectedMood, entryText.trim());
      // Reset form
      setEntryText("");
      setSelectedMood(null);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  if (!isMounted) return null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
      {/* Entry Form (Left / Col 3) */}
      <section className="lg:col-span-3 space-y-6">
        <div className="flex items-center gap-2 mb-2">
          <div className="bg-teal-500/10 p-2 rounded-2xl text-teal-600 dark:text-teal-400">
            <BookOpen className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-800 dark:text-white tracking-tight">
              Daily Mood Journal
            </h2>
            <p className="text-xs text-slate-400 font-semibold tracking-wider uppercase mt-0.5">
              Reflect on your exam journey
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="glass p-6 rounded-3xl border border-teal-100/50 dark:border-slate-800/50 space-y-6 shadow-sm">
          {/* Mood Selection */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
              How are you feeling right now?
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {MOODS.map((item) => {
                const isSelected = selectedMood === item.mood;
                return (
                  <button
                    key={item.mood}
                    type="button"
                    onClick={() => setSelectedMood(item.mood)}
                    className={`p-3 rounded-2xl border text-left transition-all duration-300 hover:scale-[1.03] flex flex-col justify-between min-h-[90px] ${
                      isSelected
                        ? "bg-teal-500 text-white border-teal-500 shadow-md shadow-teal-500/10"
                        : `${item.color} ${item.border} hover:border-teal-300 dark:hover:border-teal-800`
                    }`}
                  >
                    <span className="text-2xl">{item.emoji}</span>
                    <div>
                      <h4 className="text-xs font-extrabold tracking-tight">{item.label}</h4>
                      <p className={`text-[9px] mt-0.5 leading-tight ${isSelected ? "text-white/80" : "text-slate-400"}`}>
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Thoughts Input */}
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
              Write down your thoughts
            </label>
            <textarea
              required
              rows={5}
              value={entryText}
              onChange={(e) => setEntryText(e.target.value)}
              placeholder="How is revision going? Talk about any exam stress, mock scores, focus levels, time management challenges, or family expectations..."
              className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm leading-relaxed"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting || !selectedMood || !entryText.trim()}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-bold py-3.5 px-6 rounded-2xl shadow-md shadow-teal-500/10 hover:shadow-lg disabled:opacity-50 disabled:scale-100 active:scale-95 transition-all text-xs cursor-pointer"
          >
            {isAnalyzingEntry ? "AI is Analyzing Emotions..." : "Save and Analyze Entry"}
          </button>
        </form>
      </section>

      {/* History Log (Right / Col 2) */}
      <section className="lg:col-span-2 space-y-6">
        <div>
          <h3 className="text-base font-extrabold text-slate-800 dark:text-white tracking-tight">
            Journal Logs & History
          </h3>
          <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase mt-0.5">
            Total logs: {entries.length}
          </p>
        </div>

        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 scrollbar-none">
          {entries.length === 0 ? (
            <div className="glass p-8 rounded-3xl text-center border border-slate-200/40 dark:border-slate-800/40">
              <BookOpen className="w-10 h-10 text-teal-200 dark:text-teal-900 mx-auto mb-2" />
              <h4 className="text-xs font-bold text-slate-650 dark:text-slate-350">Your journal is empty</h4>
              <p className="text-[10px] text-slate-400 mt-1 max-w-[200px] mx-auto leading-relaxed">
                Log today's thoughts and emotions to start tracking your mental wellness.
              </p>
            </div>
          ) : (
            entries.map((entry) => {
              const moodInfo = MOODS.find((m) => m.mood === entry.mood);
              return (
                <div 
                  key={entry.id} 
                  className="glass p-5 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 space-y-4 hover:shadow-md transition-all duration-300 animate-slide-up"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">{moodInfo?.emoji}</span>
                      <div>
                        <h4 className="text-xs font-extrabold text-slate-850 dark:text-slate-100">
                          {entry.mood}
                        </h4>
                        <div className="flex items-center gap-1 text-[9px] text-slate-400 font-semibold mt-0.5">
                          <Calendar className="w-3 h-3" />
                          <span>
                            {new Date(entry.date).toLocaleDateString(undefined, { 
                              weekday: "short",
                              month: "short", 
                              day: "numeric" 
                            })}
                          </span>
                          <span>•</span>
                          <Clock className="w-3 h-3" />
                          <span>
                            {new Date(entry.date).toLocaleTimeString(undefined, {
                              hour: "2-digit",
                              minute: "2-digit"
                            })}
                          </span>
                        </div>
                      </div>
                    </div>
                    
                    <button
                      onClick={() => deleteEntry(entry.id)}
                      className="text-slate-350 hover:text-rose-500 p-1.5 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-all"
                      title="Delete Entry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Body Text */}
                  <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-medium line-clamp-4 hover:line-clamp-none transition-all">
                    {entry.entryText}
                  </p>

                  {/* Gemini Analysis Section */}
                  {entry.analyzing ? (
                    <div className="bg-slate-50/50 dark:bg-slate-950/30 p-3 rounded-2xl border border-slate-100/50 dark:border-slate-850 animate-pulse space-y-2">
                      <div className="h-3 w-2/3 bg-slate-200 dark:bg-slate-800 rounded" />
                      <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded" />
                      <div className="h-2 w-5/6 bg-slate-200 dark:bg-slate-800 rounded" />
                    </div>
                  ) : entry.error ? (
                    <div className="bg-rose-500/5 border border-rose-200/10 dark:border-rose-950 p-3 rounded-2xl flex gap-2 items-center">
                      <AlertCircle className="w-4 h-4 text-rose-500 shrink-0" />
                      <span className="text-[10px] text-rose-450 dark:text-rose-400 font-semibold">
                        {entry.error}
                      </span>
                    </div>
                  ) : entry.analysis ? (
                    <div className="bg-teal-500/5 border border-teal-200/10 dark:border-teal-900/20 p-4 rounded-2xl space-y-3.5">
                      <div className="flex items-center gap-1.5 text-teal-600 dark:text-teal-400">
                        <Sparkles className="w-3.5 h-3.5 animate-pulse" />
                        <span className="text-[10px] font-extrabold uppercase tracking-wider">AI Emotional Analysis</span>
                      </div>

                      {/* Stress & Motivation Gauges */}
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[9px] font-bold text-slate-400 uppercase">
                            <span>Stress Level</span>
                            <span className="text-slate-800 dark:text-slate-200">{entry.analysis.stressLevel}/10</span>
                          </div>
                          <div className="w-full bg-slate-200/50 dark:bg-slate-800 h-1 rounded-full overflow-hidden">
                            <div 
                              className={`h-full rounded-full ${
                                entry.analysis.stressLevel >= 7 ? "bg-rose-500" : entry.analysis.stressLevel >= 4 ? "bg-amber-500" : "bg-emerald-500"
                              }`}
                              style={{ width: `${entry.analysis.stressLevel * 10}%` }}
                            />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex items-center justify-between text-[9px] font-bold text-slate-400 uppercase">
                            <span>Motivation</span>
                            <span className="text-slate-800 dark:text-slate-200">{entry.analysis.motivationLevel}/10</span>
                          </div>
                          <div className="w-full bg-slate-200/50 dark:bg-slate-800 h-1 rounded-full overflow-hidden">
                            <div 
                              className="h-full rounded-full bg-amber-500"
                              style={{ width: `${entry.analysis.motivationLevel * 10}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Triggers Identified */}
                      {entry.analysis.keyTriggers?.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {entry.analysis.keyTriggers.map((t, i) => (
                            <span 
                              key={i} 
                              className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 bg-slate-200/50 dark:bg-slate-800/80 rounded-md text-slate-500 dark:text-slate-400"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* AI Coping Advice */}
                      <p className="text-[11px] text-slate-650 dark:text-slate-350 leading-relaxed font-semibold italic border-l-2 border-teal-500/30 pl-2">
                        {entry.analysis.explanation}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
