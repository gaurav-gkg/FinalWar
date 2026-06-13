"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export type ExamType = "JEE" | "NEET" | "UPSC" | "GATE" | "CAT" | "CUET" | "Other";

export interface EmotionAnalysis {
  mood: string;
  stressLevel: number; // 0 to 10
  motivationLevel: number; // 0 to 10
  burnoutRisk: "Low" | "Moderate" | "High";
  keyTriggers: string[];
  explanation: string;
  wellnessTip: string;
}

export interface JournalEntry {
  id: string;
  date: string; // ISO string
  examType: ExamType;
  mood: "Happy" | "Neutral" | "Stressed" | "Anxious" | "Motivated" | "Burned Out";
  entryText: string;
  analysis?: EmotionAnalysis;
  analyzing?: boolean;
  error?: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string; // ISO string
}

export interface StudentProfile {
  name: string;
  examType: ExamType;
  examDate?: string;
  dailyGoal?: string;
}

export interface StressPatternAnalysis {
  lastAnalyzed: string;
  triggers: {
    examPressure: number; // percentage / score 0-100
    fearOfFailure: number;
    familyExpectations: number;
    timeManagement: number;
    lackOfConfidence: number;
  };
  summary: string;
  strategies: string[];
}

interface WellnessContextType {
  entries: JournalEntry[];
  chatHistory: ChatMessage[];
  profile: StudentProfile;
  patterns: StressPatternAnalysis | null;
  isMounted: boolean;
  isAnalyzingEntry: boolean;
  isAnalyzingPatterns: boolean;
  isChatLoading: boolean;
  addEntry: (mood: JournalEntry["mood"], text: string) => Promise<void>;
  deleteEntry: (id: string) => void;
  clearAllEntries: () => void;
  sendMessage: (text: string) => Promise<void>;
  clearChat: () => void;
  updateProfile: (profile: Partial<StudentProfile>) => void;
  refreshStressPatterns: () => Promise<void>;
}

const defaultProfile: StudentProfile = {
  name: "Aspirant",
  examType: "JEE",
  dailyGoal: "Take 3 mindful breaks and study with focus",
};

const WellnessContext = createContext<WellnessContextType | undefined>(undefined);

export const WellnessProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [profile, setProfile] = useState<StudentProfile>(defaultProfile);
  const [patterns, setPatterns] = useState<StressPatternAnalysis | null>(null);

  const [isMounted, setIsMounted] = useState(false);
  const [isAnalyzingEntry, setIsAnalyzingEntry] = useState(false);
  const [isAnalyzingPatterns, setIsAnalyzingPatterns] = useState(false);
  const [isChatLoading, setIsChatLoading] = useState(false);

  // Load state from localStorage on mount
  useEffect(() => {
    try {
      const storedEntries = localStorage.getItem("wellness_journal_entries");
      const storedChat = localStorage.getItem("wellness_chat_history");
      const storedProfile = localStorage.getItem("wellness_student_profile");
      const storedPatterns = localStorage.getItem("wellness_stress_patterns");

      if (storedEntries) setEntries(JSON.parse(storedEntries));
      if (storedChat) setChatHistory(JSON.parse(storedChat));
      if (storedProfile) setProfile(JSON.parse(storedProfile));
      if (storedPatterns) setPatterns(JSON.parse(storedPatterns));
    } catch (e) {
      console.error("Error loading state from localStorage", e);
    }
    setIsMounted(true);
  }, []);

  // Save changes to localStorage
  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("wellness_journal_entries", JSON.stringify(entries));
  }, [entries, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("wellness_chat_history", JSON.stringify(chatHistory));
  }, [chatHistory, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    localStorage.setItem("wellness_student_profile", JSON.stringify(profile));
  }, [profile, isMounted]);

  useEffect(() => {
    if (!isMounted) return;
    if (patterns) {
      localStorage.setItem("wellness_stress_patterns", JSON.stringify(patterns));
    } else {
      localStorage.removeItem("wellness_stress_patterns");
    }
  }, [patterns, isMounted]);

  // Update Student Profile
  const updateProfile = (updated: Partial<StudentProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  // Add a Journal Entry
  const addEntry = async (mood: JournalEntry["mood"], text: string) => {
    const newEntry: JournalEntry = {
      id: Math.random().toString(36).substring(2, 9),
      date: new Date().toISOString(),
      examType: profile.examType,
      mood,
      entryText: text,
      analyzing: true,
    };

    // Optimistically add the entry
    setEntries((prev) => [newEntry, ...prev]);
    setIsAnalyzingEntry(true);

    try {
      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "analyze-entry",
          entryText: text,
          mood,
          examType: profile.examType,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to analyze entry");
      }

      const result = await response.json();
      
      setEntries((prev) =>
        prev.map((item) =>
          item.id === newEntry.id
            ? { ...item, analyzing: false, analysis: result.analysis }
            : item
        )
      );
    } catch (error) {
      console.error("Error analyzing entry:", error);
      setEntries((prev) =>
        prev.map((item) =>
          item.id === newEntry.id
            ? {
                ...item,
                analyzing: false,
                error: "AI analysis unavailable. Standard journal saved.",
              }
            : item
        )
      );
    } finally {
      setIsAnalyzingEntry(false);
    }
  };

  // Delete a Journal Entry
  const deleteEntry = (id: string) => {
    setEntries((prev) => prev.filter((item) => item.id !== id));
  };

  // Clear All Journal Entries
  const clearAllEntries = () => {
    setEntries([]);
    setPatterns(null);
  };

  // Send a Chat Coach Message
  const sendMessage = async (text: string) => {
    const userMsg: ChatMessage = {
      id: Math.random().toString(36).substring(2, 9),
      sender: "user",
      text,
      timestamp: new Date().toISOString(),
    };

    const updatedHistory = [...chatHistory, userMsg];
    setChatHistory(updatedHistory);
    setIsChatLoading(true);

    try {
      // Send last 10 messages for conversation context
      const chatContext = updatedHistory.slice(-10);

      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "chat-coach",
          chatHistory: chatContext,
          newMessage: text,
          examType: profile.examType,
          studentName: profile.name,
        }),
      });

      if (!response.ok) {
        throw new Error("Coach failed to respond");
      }

      const result = await response.json();

      const coachMsg: ChatMessage = {
        id: Math.random().toString(36).substring(2, 9),
        sender: "assistant",
        text: result.response,
        timestamp: new Date().toISOString(),
      };

      setChatHistory((prev) => [...prev, coachMsg]);
    } catch (error) {
      console.error("Error in chat coach:", error);
      const errorMsg: ChatMessage = {
        id: Math.random().toString(36).substring(2, 9),
        sender: "assistant",
        text: "I'm having trouble connecting right now, but I want you to know I'm here for you. Please try saying that again or take a deep breath in the meantime.",
        timestamp: new Date().toISOString(),
      };
      setChatHistory((prev) => [...prev, errorMsg]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Clear Chat History
  const clearChat = () => {
    setChatHistory([]);
  };

  // Refresh Stress Patterns
  const refreshStressPatterns = async () => {
    if (entries.length < 2) return;
    setIsAnalyzingPatterns(true);

    try {
      // Send all journal texts and moods for pattern analysis
      const journalData = entries.map((e) => ({
        date: e.date.split("T")[0],
        mood: e.mood,
        text: e.entryText,
        stressLevel: e.analysis?.stressLevel,
      }));

      const response = await fetch("/api/gemini", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "analyze-triggers",
          journalData,
          examType: profile.examType,
        }),
      });

      if (!response.ok) {
        throw new Error("Trigger analysis failed");
      }

      const result = await response.json();
      setPatterns(result.patterns);
    } catch (error) {
      console.error("Error analyzing patterns:", error);
    } finally {
      setIsAnalyzingPatterns(false);
    }
  };

  return (
    <WellnessContext.Provider
      value={{
        entries,
        chatHistory,
        profile,
        patterns,
        isMounted,
        isAnalyzingEntry,
        isAnalyzingPatterns,
        isChatLoading,
        addEntry,
        deleteEntry,
        clearAllEntries,
        sendMessage,
        clearChat,
        updateProfile,
        refreshStressPatterns,
      }}
    >
      {children}
    </WellnessContext.Provider>
  );
};

export const useWellnessStore = () => {
  const context = useContext(WellnessContext);
  if (!context) {
    throw new Error("useWellnessStore must be used within a WellnessProvider");
  }
  return context;
};
