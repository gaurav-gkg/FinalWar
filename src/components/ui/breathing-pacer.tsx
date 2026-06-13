"use client";

import React, { useState, useEffect, useRef } from "react";
import { Play, Square, Wind, Info } from "lucide-react";

type BreathingMethod = "calm" | "box";

interface PhaseConfig {
  name: string;
  duration: number; // in seconds
  instruction: string;
  scale: string; // Tailwind scale class
  color: string; // Tailwind color class
}

const METHODS: Record<BreathingMethod, { name: string; description: string; phases: PhaseConfig[] }> = {
  calm: {
    name: "Calm Breathing (4-7-8)",
    description: "Deeply relaxes the nervous system and reduces immediate exam panic.",
    phases: [
      { name: "Inhale", duration: 4, instruction: "Breathe in slowly through your nose...", scale: "scale-125", color: "bg-emerald-400 dark:bg-emerald-500" },
      { name: "Hold", duration: 7, instruction: "Hold your breath, feel the peace...", scale: "scale-125", color: "bg-teal-500 dark:bg-teal-600" },
      { name: "Exhale", duration: 8, instruction: "Exhale fully through your mouth...", scale: "scale-75", color: "bg-sky-400 dark:bg-sky-500" },
    ],
  },
  box: {
    name: "Box Breathing (4-4-4-4)",
    description: "Resets focus, clears brain fog, and helps regain control before studying.",
    phases: [
      { name: "Inhale", duration: 4, instruction: "Breathe in deeply...", scale: "scale-125", color: "bg-emerald-400 dark:bg-emerald-500" },
      { name: "Hold", duration: 4, instruction: "Hold and stay centered...", scale: "scale-125", color: "bg-teal-500 dark:bg-teal-600" },
      { name: "Exhale", duration: 4, instruction: "Exhale slowly...", scale: "scale-75", color: "bg-sky-400 dark:bg-sky-500" },
      { name: "Rest", duration: 4, instruction: "Rest and observe your calm...", scale: "scale-75", color: "bg-slate-300 dark:bg-slate-700" },
    ],
  },
};

export const BreathingPacer: React.FC = () => {
  const [methodKey, setMethodKey] = useState<BreathingMethod>("calm");
  const [isActive, setIsActive] = useState(false);
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [cycleCount, setCycleCount] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const currentMethod = METHODS[methodKey];
  const currentPhase = currentMethod.phases[currentPhaseIndex];

  // Handle playing state
  useEffect(() => {
    if (isActive) {
      // Start the phase timer
      setTimeLeft(currentPhase.duration);
      
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            // Move to next phase
            setCurrentPhaseIndex((prevIndex) => {
              const nextIndex = (prevIndex + 1) % currentMethod.phases.length;
              if (nextIndex === 0) {
                setCycleCount((c) => c + 1);
              }
              return nextIndex;
            });
            return 0; // Will be set to next phase's duration on next run
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
      setCurrentPhaseIndex(0);
      setTimeLeft(0);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, currentPhaseIndex, methodKey]);

  // Adjust timeLeft when phase changes
  useEffect(() => {
    if (isActive) {
      setTimeLeft(currentMethod.phases[currentPhaseIndex].duration);
    }
  }, [currentPhaseIndex, isActive, methodKey]);

  const handleStart = () => {
    setIsActive(true);
    setCycleCount(0);
    setCurrentPhaseIndex(0);
  };

  const handleStop = () => {
    setIsActive(false);
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white/70 dark:bg-slate-900/70 backdrop-blur-md rounded-3xl border border-teal-100 dark:border-slate-800 shadow-xl max-w-md w-full mx-auto">
      <div className="flex items-center gap-2 mb-4 text-teal-600 dark:text-teal-400">
        <Wind className="w-6 h-6 animate-pulse" />
        <h3 className="text-xl font-bold tracking-tight">Mindful Breathing Guide</h3>
      </div>

      {/* Select Breathing Method */}
      {!isActive && (
        <div className="grid grid-cols-2 gap-2 w-full mb-6">
          {(Object.keys(METHODS) as BreathingMethod[]).map((key) => (
            <button
              key={key}
              onClick={() => setMethodKey(key)}
              className={`p-3 rounded-2xl text-xs font-semibold border transition-all duration-300 ${
                methodKey === key
                  ? "bg-teal-50 border-teal-200 text-teal-700 dark:bg-teal-950/40 dark:border-teal-900 dark:text-teal-300"
                  : "bg-slate-50 border-slate-100 text-slate-600 hover:bg-slate-100 dark:bg-slate-800/40 dark:border-slate-800 dark:text-slate-400 dark:hover:bg-slate-800/80"
              }`}
            >
              {METHODS[key].name}
            </button>
          ))}
        </div>
      )}

      {/* Breathing Circle Visualization */}
      <div className="relative flex items-center justify-center w-64 h-64 mb-6">
        {/* Outer Ring */}
        <div className="absolute inset-0 rounded-full border border-teal-100/50 dark:border-slate-800/50 animate-ping opacity-25" />
        <div className="absolute inset-4 rounded-full border border-teal-200/40 dark:border-teal-900/40" />

        {/* Animated Inner Circle */}
        <div
          className={`w-36 h-36 rounded-full transition-all ease-in-out duration-[4000ms] flex flex-col items-center justify-center text-white shadow-lg ${
            isActive ? currentPhase.scale + " " + currentPhase.color : "scale-100 bg-teal-600 dark:bg-teal-700"
          }`}
          style={{
            // Smoothly adjust transition duration depending on the phase duration
            transitionDuration: isActive ? `${currentPhase.duration * 1000}ms` : "1000ms",
          }}
        >
          {isActive ? (
            <div className="text-center p-4">
              <span className="text-2xl font-black">{timeLeft}s</span>
              <p className="text-[10px] uppercase font-bold tracking-widest mt-1 opacity-90">
                {currentPhase.name}
              </p>
            </div>
          ) : (
            <Wind className="w-12 h-12" />
          )}
        </div>
      </div>

      {/* Text Instruction */}
      <div className="text-center min-h-[64px] mb-6 px-4">
        {isActive ? (
          <>
            <h4 className="text-lg font-bold text-teal-800 dark:text-teal-200 transition-all">
              {currentPhase.name === "Hold" ? "Hold..." : currentPhase.name}
            </h4>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {currentPhase.instruction}
            </p>
          </>
        ) : (
          <>
            <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300">
              {currentMethod.name}
            </h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-[280px] mx-auto">
              {currentMethod.description}
            </p>
          </>
        )}
      </div>

      {/* Control Buttons */}
      <div className="flex items-center gap-4">
        {!isActive ? (
          <button
            onClick={handleStart}
            className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 text-white font-bold py-3 px-8 rounded-full shadow-md shadow-teal-500/10 hover:shadow-lg hover:shadow-teal-500/20 active:scale-95 transition-all text-sm"
          >
            <Play className="w-4 h-4 fill-current" />
            Start Session
          </button>
        ) : (
          <button
            onClick={handleStop}
            className="flex items-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 px-8 rounded-full shadow-md shadow-rose-500/10 hover:shadow-lg hover:shadow-rose-500/20 active:scale-95 transition-all text-sm"
          >
            <Square className="w-4 h-4 fill-current" />
            Stop Session
          </button>
        )}
      </div>

      {/* Session Stats */}
      {isActive && (
        <div className="mt-6 flex items-center gap-4 text-xs font-semibold text-slate-500 dark:text-slate-400">
          <span>Cycles: {cycleCount}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-slate-300 dark:bg-slate-700" />
          <span>Active: {currentMethod.phases.length} Steps</span>
        </div>
      )}
    </div>
  );
};
