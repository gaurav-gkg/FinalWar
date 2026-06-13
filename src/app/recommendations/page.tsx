"use client";

import React, { useState, useEffect } from "react";
import { useWellnessStore, ExamType } from "@/hooks/use-wellness-store";
import { BreathingPacer } from "@/components/ui/breathing-pacer";
import { 
  Sparkles, 
  Wind, 
  CheckSquare, 
  Square,
  Clock, 
  HelpCircle, 
  BookOpen, 
  Smile, 
  AlertCircle,
  Lightbulb
} from "lucide-react";

// Curated Exam Coping Strategies
const EXAM_TIPS: Record<ExamType, { title: string; tips: string[] }> = {
  JEE: {
    title: "JEE Preparation Coping Tips",
    tips: [
      "Avoid post-mock test obsession. Write down your conceptual errors and move on; mock scores do not define your JEE Advanced rank.",
      "Buffer your PCM schedule: dedicate 15 minutes of relaxation after solving highly demanding physics/math problem sets.",
      "Block out peer comparison. Other students starting their revision earlier doesn't dictate your performance on exam day.",
    ],
  },
  NEET: {
    title: "NEET Biology & Chemistry Coping Tips",
    tips: [
      "Mitigate biology rote learning fatigue: use mnemonic mapping and take a 5-minute break for every 45 minutes of heavy study.",
      "Match your biological clock: study high-focus MCQs between 2:00 PM and 5:00 PM to align with standard NEET exam timings.",
      "Accept that error logs are your friend: tracking incorrect answers is the single fastest way to cross the 600+ threshold.",
    ],
  },
  UPSC: {
    title: "UPSC Long-Haul Preparation Tips",
    tips: [
      "Combat isolation: schedule a weekly brief study group check-in or converse with family to disconnect from current affairs.",
      "Separate facts from emotion: if daily editorial news is overwhelming, limit newspaper reading to 1.5 hours maximum per day.",
      "Celebrate non-academic progress: write down 3 things you are grateful for outside of your syllabus reading progress.",
    ],
  },
  GATE: {
    title: "GATE Conceptual & Technical Coping Tips",
    tips: [
      "Avoid formula overload: summarize formulas on flashcards, and focus on fundamental conceptual derivations during study intervals.",
      "Decompress after numerical analysis: perform progressive muscle relaxation or shoulder rolls after 2 hours of calculations.",
      "Balance semester exams with GATE: allocate distinct time blocks rather than multitasking, which increases stress.",
    ],
  },
  CAT: {
    title: "CAT Speed & Strategy Coping Tips",
    tips: [
      "Pace through section lockouts: if a DILR set is stuck, use a 4-7-8 breath to release tension and move to the next question.",
      "Separate speed from value: accuracy is key. Take mocks as strategic simulations, not emotional validators.",
      "Avoid late-night quantitative grinds. Focus on verbal comprehension during periods of mental freshness.",
    ],
  },
  CUET: {
    title: "CUET High-Volume Coping Tips",
    tips: [
      "Coordinate board exams with CUET: align matching syllabus chapters to reduce duplication of efforts.",
      "Pace MCQ practices: treat question drills as playful training, rather than formal exams.",
      "Dedicate one weekend evening completely to hobbies or social rest to recharge your motivation.",
    ],
  },
  Other: {
    title: "General Exam Coping Tips",
    tips: [
      "Follow the 50-10 rule: study with high focus for 50 minutes, then take a 10-minute walk or stretch completely away from screens.",
      "Hydrate frequently: dehydration mimics signs of academic anxiety and fatigue, lowering retention.",
      "Set realistic daily targets. Achieving 3 high-priority tasks is better than planning 10 and feeling guilty.",
    ],
  },
};

interface HabitChecklist {
  id: string;
  label: string;
  completed: boolean;
}

const DEFAULT_HABITS = [
  { id: "1", label: "Took a 10-minute walk outside", completed: false },
  { id: "2", label: "Drank at least 2 liters of water", completed: false },
  { id: "3", label: "Solved problems with Pomodoro breaks", completed: false },
  { id: "4", label: "Avoided screen time during meals", completed: false },
  { id: "5", label: "Completed a 5-minute breathing session", completed: false },
];

export default function RecommendationsPage() {
  const { profile, isMounted } = useWellnessStore();
  const [habits, setHabits] = useState<HabitChecklist[]>(DEFAULT_HABITS);

  // Load habit checklist from local storage on mount
  useEffect(() => {
    if (isMounted) {
      try {
        const stored = localStorage.getItem("wellness_habits_checklist");
        if (stored) {
          setHabits(JSON.parse(stored));
        }
      } catch (e) {
        console.error("Error loading habits:", e);
      }
    }
  }, [isMounted]);

  const toggleHabit = (id: string) => {
    const updated = habits.map((h) =>
      h.id === id ? { ...h, completed: !h.completed } : h
    );
    setHabits(updated);
    localStorage.setItem("wellness_habits_checklist", JSON.stringify(updated));
  };

  const resetHabits = () => {
    const updated = habits.map((h) => ({ ...h, completed: false }));
    setHabits(updated);
    localStorage.setItem("wellness_habits_checklist", JSON.stringify(updated));
  };

  if (!isMounted) return null;

  const examTipData = EXAM_TIPS[profile.examType] || EXAM_TIPS.Other;
  const completedCount = habits.filter((h) => h.completed).length;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-5xl mx-auto">
      {/* Breathing Guide (Left / Col 2) */}
      <section className="lg:col-span-2 space-y-6 flex flex-col justify-start">
        <div>
          <h2 className="text-xl font-extrabold text-slate-800 dark:text-white tracking-tight flex items-center gap-2">
            <Wind className="w-5 h-5 text-teal-500 animate-pulse" />
            Mindful Breathing
          </h2>
          <p className="text-xs text-slate-400 font-semibold tracking-wider uppercase mt-0.5">
            Reset your focus and clear panic
          </p>
        </div>
        <BreathingPacer />
      </section>

      {/* Habits & Exam Advice (Right / Col 3) */}
      <section className="lg:col-span-3 space-y-6">
        
        {/* Habit Checklist Panel */}
        <div className="glass p-6 rounded-3xl border border-slate-200/40 dark:border-slate-800/40 space-y-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-extrabold text-sm text-slate-800 dark:text-white tracking-tight flex items-center gap-1.5">
                <CheckSquare className="w-4.5 h-4.5 text-teal-500" />
                Daily Recharge Checklist
              </h3>
              <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase mt-0.5">
                Micro-habits to prevent burnout
              </p>
            </div>
            
            {completedCount > 0 && (
              <button
                onClick={resetHabits}
                className="text-[10px] text-slate-400 hover:text-teal-600 font-bold uppercase tracking-wider transition-all"
              >
                Reset
              </button>
            )}
          </div>

          {/* Progress bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase">
              <span>Progress</span>
              <span>{completedCount} / {habits.length} Complete</span>
            </div>
            <div className="w-full bg-slate-100 dark:bg-slate-950 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full bg-teal-500 transition-all duration-500" 
                style={{ width: `${(completedCount / habits.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="space-y-2.5 pt-2">
            {habits.map((habit) => (
              <button
                key={habit.id}
                onClick={() => toggleHabit(habit.id)}
                className="flex items-center gap-3 w-full p-3 text-left rounded-2xl bg-slate-50/50 dark:bg-slate-950/30 border border-slate-200/20 dark:border-slate-800/20 hover:border-teal-100 dark:hover:border-teal-900/40 hover:bg-teal-50/20 dark:hover:bg-teal-950/10 transition-all duration-200 text-xs font-semibold text-slate-700 dark:text-slate-350 cursor-pointer"
              >
                {habit.completed ? (
                  <CheckSquare className="w-4.5 h-4.5 text-teal-500 shrink-0" />
                ) : (
                  <Square className="w-4.5 h-4.5 text-slate-300 dark:text-slate-700 shrink-0" />
                )}
                <span className={habit.completed ? "line-through text-slate-400 dark:text-slate-650" : ""}>
                  {habit.label}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Exam Coping Tips Panel */}
        <div className="glass p-6 rounded-3xl border border-slate-200/40 dark:border-slate-800/40 space-y-4 shadow-sm">
          <div className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
            <Lightbulb className="w-4.5 h-4.5 animate-pulse" />
            <h3 className="font-extrabold text-sm text-slate-805 dark:text-white tracking-tight">
              {examTipData.title}
            </h3>
          </div>

          <div className="space-y-3.5 pt-1">
            {examTipData.tips.map((tip, idx) => (
              <div key={idx} className="bg-slate-50/60 dark:bg-slate-950/20 p-4 rounded-2xl border border-slate-100/50 dark:border-slate-850 flex items-start gap-3">
                <span className="flex items-center justify-center w-5 h-5 rounded-lg bg-amber-500/10 text-amber-500 text-xs font-bold shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-350 leading-relaxed font-semibold">
                  {tip}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
