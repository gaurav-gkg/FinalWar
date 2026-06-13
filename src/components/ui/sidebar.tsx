"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useWellnessStore, ExamType } from "@/hooks/use-wellness-store";
import {
  LayoutDashboard,
  BookOpen,
  MessageSquare,
  TrendingUp,
  Sparkles,
  User,
  Brain,
  Check,
  ChevronDown
} from "lucide-react";

export const Sidebar: React.FC = () => {
  const pathname = usePathname();
  const { profile, updateProfile, isMounted } = useWellnessStore();
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [tempName, setTempName] = useState("");
  const [tempExam, setTempExam] = useState<ExamType>("JEE");

  const navItems = [
    { name: "Dashboard", href: "/", icon: LayoutDashboard },
    { name: "Journal", href: "/journal", icon: BookOpen },
    { name: "AI Coach", href: "/coach", icon: MessageSquare },
    { name: "Stress Patterns", href: "/patterns", icon: TrendingUp },
    { name: "Daily Tips", href: "/recommendations", icon: Sparkles },
  ];

  const handleOpenProfile = () => {
    setTempName(profile.name);
    setTempExam(profile.examType);
    setShowProfileModal(true);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name: tempName || "Aspirant", examType: tempExam });
    setShowProfileModal(false);
  };

  if (!isMounted) return null;

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 fixed inset-y-0 left-0 bg-white/60 dark:bg-slate-950/60 backdrop-blur-xl border-r border-slate-200/50 dark:border-slate-800/50 p-6 z-30 justify-between">
        <div>
          {/* Brand Logo */}
          <div className="flex items-center gap-2 px-2 py-4 mb-6">
            <div className="bg-gradient-to-tr from-teal-500 to-emerald-400 p-2 rounded-2xl text-white shadow-md shadow-teal-500/20">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h1 className="font-extrabold text-lg tracking-tight bg-gradient-to-r from-teal-600 to-emerald-500 dark:from-teal-400 dark:to-emerald-300 bg-clip-text text-transparent">
                AspirantMind
              </h1>
              <p className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase">
                AI Wellness Partner
              </p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? "bg-teal-500 text-white shadow-lg shadow-teal-500/15 scale-[1.02]"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100/50 dark:hover:bg-slate-900/50 hover:text-slate-950 dark:hover:text-white"
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Profile Card Trigger */}
        <div className="border-t border-slate-200/50 dark:border-slate-800/50 pt-4">
          <button
            onClick={handleOpenProfile}
            className="flex items-center gap-3 w-full p-3 rounded-2xl hover:bg-slate-100/50 dark:hover:bg-slate-900/50 text-left transition-all duration-300"
          >
            <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-950 flex items-center justify-center text-teal-600 dark:text-teal-400 font-bold border border-teal-200/30 dark:border-teal-900/30">
              {profile.name.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 overflow-hidden">
              <h4 className="text-sm font-bold truncate text-slate-800 dark:text-slate-200">
                {profile.name}
              </h4>
              <p className="text-xs text-slate-400 font-medium truncate">
                Target: {profile.examType}
              </p>
            </div>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-t border-slate-200/40 dark:border-slate-800/40 px-3 py-2 flex justify-around items-center z-40 shadow-xl">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all duration-300 ${
                isActive
                  ? "text-teal-600 dark:text-teal-400 font-bold"
                  : "text-slate-500 dark:text-slate-400"
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px] tracking-wide font-medium">{item.name.split(" ")[0]}</span>
            </Link>
          );
        })}
        <button
          onClick={handleOpenProfile}
          className="flex flex-col items-center gap-1 p-2 rounded-xl text-slate-500 dark:text-slate-400"
        >
          <User className="w-5 h-5" />
          <span className="text-[10px] tracking-wide font-medium">Profile</span>
        </button>
      </nav>

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fade-in">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-teal-100 dark:border-slate-850 p-6 max-w-sm w-full shadow-2xl animate-scale-up">
            <h3 className="text-lg font-bold text-slate-850 dark:text-slate-100 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-teal-500" />
              Student Profile
            </h3>
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={tempName}
                  onChange={(e) => setTempName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                  placeholder="Enter name"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Target Exam
                </label>
                <select
                  value={tempExam}
                  onChange={(e) => setTempExam(e.target.value as ExamType)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 focus:outline-none focus:ring-2 focus:ring-teal-500 text-sm"
                >
                  <option value="JEE">JEE (Engineering)</option>
                  <option value="NEET">NEET (Medical)</option>
                  <option value="UPSC">UPSC (Civil Services)</option>
                  <option value="GATE">GATE (Post-Grad Engineering)</option>
                  <option value="CAT">CAT (Management)</option>
                  <option value="CUET">CUET (Undergrad Admissions)</option>
                  <option value="Other">Other Exams</option>
                </select>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowProfileModal(false)}
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl text-xs font-bold bg-teal-500 hover:bg-teal-600 text-white flex items-center justify-center gap-1 transition-all shadow-md shadow-teal-500/10"
                >
                  <Check className="w-4 h-4" />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
