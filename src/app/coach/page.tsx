"use client";

import React, { useState, useEffect, useRef } from "react";
import { useWellnessStore } from "@/hooks/use-wellness-store";
import { 
  MessageSquare, 
  Send, 
  Trash2, 
  Sparkles, 
  Brain, 
  User, 
  Bot, 
  ArrowRight,
  RefreshCw
} from "lucide-react";

const STARTER_PROMPTS = [
  { text: "Overwhelmed by mock test scores", prompt: "I just got my mock test results back and they are way below my target. I'm feeling extremely discouraged, anxious, and worried about my exam. Can you help me process this?" },
  { text: "Managing family expectations", prompt: "My parents have very high expectations for my exam results. The constant pressure of not wanting to disappoint them is making it hard for me to study. How do I cope?" },
  { text: "Can't focus on revision", prompt: "I have a lot of syllabus backlog and I find myself procrastinating or losing concentration after 15 minutes of reading. How can I reset my attention span?" },
  { text: "Feeling burned out and tired", prompt: "I've been studying 10-12 hours a day for weeks and now I feel completely empty, exhausted, and lack any motivation. What should I do to recover?" },
];

export default function CoachPage() {
  const { chatHistory, sendMessage, clearChat, isChatLoading, profile, isMounted } = useWellnessStore();
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatHistory, isChatLoading]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isChatLoading) return;

    const msg = inputText.trim();
    setInputText("");
    await sendMessage(msg);
  };

  const handleStarterClick = async (promptText: string) => {
    if (isChatLoading) return;
    await sendMessage(promptText);
  };

  // Safe custom inline markdown parser for bold (**) and bullet lists (-)
  const renderMessageContent = (text: string) => {
    const lines = text.split("\n");
    return (
      <div className="space-y-1.5">
        {lines.map((line, idx) => {
          let clean = line.trim();
          if (!clean) return <div key={idx} className="h-1.5" />;

          // Parse bold text **word** -> <strong>word</strong>
          clean = clean.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");

          // Parse bullet list items "- item" or "* item"
          if (clean.startsWith("- ") || clean.startsWith("* ")) {
            return (
              <ul key={idx} className="list-disc pl-4 space-y-0.5">
                <li 
                  className="text-xs text-slate-700 dark:text-slate-300 font-medium"
                  dangerouslySetInnerHTML={{ __html: clean.substring(2) }}
                />
              </ul>
            );
          }

          return (
            <p
              key={idx}
              className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium"
              dangerouslySetInnerHTML={{ __html: clean }}
            />
          );
        })}
      </div>
    );
  };

  if (!isMounted) return null;

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)] max-w-4xl mx-auto space-y-4">
      {/* Header Panel */}
      <section className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-teal-500/10 p-2 rounded-2xl text-teal-600 dark:text-teal-400">
            <MessageSquare className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-slate-800 dark:text-white tracking-tight">
              AI Wellness Coach
            </h2>
            <p className="text-xs text-slate-400 font-semibold tracking-wider uppercase mt-0.5">
              Chat with Serene, your empathetic helper
            </p>
          </div>
        </div>

        {chatHistory.length > 0 && (
          <button
            onClick={clearChat}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-500 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 border border-slate-200/50 dark:border-slate-800/50 transition-all cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Clear Chat
          </button>
        )}
      </section>

      {/* Main Chat Box Container */}
      <section className="flex-1 glass rounded-3xl border border-teal-100/50 dark:border-slate-800/50 flex flex-col overflow-hidden shadow-sm relative">
        
        {/* Empty Chat Starter Screen */}
        {chatHistory.length === 0 ? (
          <div className="flex-1 flex flex-col justify-center items-center p-6 md:p-8 overflow-y-auto scrollbar-none">
            <div className="bg-gradient-to-tr from-teal-500 to-emerald-400 p-4 rounded-3xl text-white shadow-lg shadow-teal-500/20 mb-4 animate-bounce">
              <Brain className="w-8 h-8" />
            </div>
            <h3 className="text-base font-extrabold text-slate-800 dark:text-white tracking-tight text-center">
              Let's talk, {profile.name}
            </h3>
            <p className="text-xs text-slate-450 dark:text-slate-400 text-center max-w-sm mt-1 mb-6 leading-relaxed">
              I am Serene, your AI companion. I understand how stressful competitive exams like {profile.examType} can be. Tell me what's on your mind.
            </p>

            {/* Quick Starters Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg w-full">
              {STARTER_PROMPTS.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => handleStarterClick(item.prompt)}
                  className="flex items-center justify-between p-3.5 text-left rounded-2xl bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/40 dark:border-slate-800/40 hover:border-teal-300 dark:hover:border-teal-800 hover:bg-teal-50/30 dark:hover:bg-teal-950/10 transition-all text-xs font-semibold text-slate-700 dark:text-slate-350 cursor-pointer shadow-sm"
                >
                  <span>{item.text}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-teal-500 shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Messages Area */
          <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4 scrollbar-none">
            {chatHistory.map((msg) => {
              const isUser = msg.sender === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 max-w-[85%] md:max-w-[75%] ${
                    isUser ? "ml-auto flex-row-reverse" : "mr-auto"
                  } animate-slide-up`}
                >
                  {/* Icon Avatar */}
                  <div
                    className={`w-7.5 h-7.5 rounded-xl flex items-center justify-center shrink-0 border ${
                      isUser
                        ? "bg-teal-150 border-teal-200/35 text-teal-600 dark:bg-teal-950 dark:border-teal-900"
                        : "bg-emerald-100 border-emerald-200/35 text-emerald-600 dark:bg-emerald-950 dark:border-emerald-900"
                    }`}
                  >
                    {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`p-3.5 rounded-2xl border ${
                      isUser
                        ? "bg-teal-500 text-white border-teal-500 shadow-md shadow-teal-500/10 rounded-tr-none"
                        : "bg-white/85 dark:bg-slate-900/85 text-slate-800 border-slate-100 dark:border-slate-800/80 rounded-tl-none"
                    }`}
                  >
                    {isUser ? (
                      <p className="text-xs font-medium leading-relaxed">{msg.text}</p>
                    ) : (
                      renderMessageContent(msg.text)
                    )}
                  </div>
                </div>
              );
            })}

            {/* Coach Loading State */}
            {isChatLoading && (
              <div className="flex items-start gap-2.5 max-w-[75%] mr-auto">
                <div className="w-7.5 h-7.5 rounded-xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center shrink-0 border border-emerald-250 dark:border-emerald-900">
                  <Bot className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="bg-white/80 dark:bg-slate-900/80 p-4 rounded-2xl rounded-tl-none border border-slate-100 dark:border-slate-800/80 flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 text-emerald-500 animate-spin" />
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Serene is thinking...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        )}

        {/* Input Bar */}
        <form
          onSubmit={handleSend}
          className="p-4 border-t border-slate-200/40 dark:border-slate-800/40 bg-white/40 dark:bg-slate-950/40 backdrop-blur-md flex gap-2"
        >
          <input
            type="text"
            required
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            disabled={isChatLoading}
            placeholder="Type your message to Serene here..."
            className="flex-1 px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/70 focus:outline-none focus:ring-2 focus:ring-teal-500 text-xs font-medium leading-relaxed disabled:opacity-50"
          />
          <button
            type="submit"
            disabled={isChatLoading || !inputText.trim()}
            className="bg-teal-500 hover:bg-teal-600 text-white p-3 rounded-2xl transition-all shadow-md shadow-teal-500/10 hover:shadow-lg disabled:opacity-40 disabled:scale-100 active:scale-95 cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4 fill-current" />
          </button>
        </form>
      </section>
    </div>
  );
}
