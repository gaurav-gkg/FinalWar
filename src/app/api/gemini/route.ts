import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini API client
const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

// Helper to sanitize JSON response from Gemini (strips markdown formatting if present)
export function sanitizeJsonString(rawString: string): string {
  let cleaned = rawString.trim();
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.substring(7);
  } else if (cleaned.startsWith("```")) {
    cleaned = cleaned.substring(3);
  }
  if (cleaned.endsWith("```")) {
    cleaned = cleaned.substring(0, cleaned.length - 3);
  }
  return cleaned.trim();
}

export async function POST(req: NextRequest) {
  if (!apiKey) {
    return NextResponse.json(
      { error: "Gemini API key is not configured in .env.local" },
      { status: 500 }
    );
  }

  try {
    const body = await req.json();
    const { action } = body;

    // Use gemini-2.5-flash for fast, structured generation
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    // 1. Analyze a single journal entry
    if (action === "analyze-entry") {
      const { entryText, mood, examType } = body;
      
      const prompt = `
        You are an expert AI emotional analyst specializing in student wellness for competitive exams.
        Analyze this student journal entry. The student is preparing for the ${examType} exam and has reported feeling "${mood}".
        
        Student Journal Entry:
        "${entryText}"
        
        Identify the underlying emotions, compute stress and motivation levels (from 0 to 10), detect burnout indicators (Low, Moderate, High), find recurring triggers (e.g., exam pressure, fear of failure, family expectations, time management, lack of confidence), and provide a simple, supportive explanation and a personalized wellness tip.
        
        You MUST respond ONLY with a valid JSON object matching the following schema. Do NOT include markdown code blocks, backticks, or any explanation outside the JSON.
        
        Schema:
        {
          "analysis": {
            "mood": "A string containing the primary detected mood (e.g. Happy, Neutral, Stressed, Anxious, Motivated, Burned Out)",
            "stressLevel": 7, // a number from 0 to 10
            "motivationLevel": 5, // a number from 0 to 10
            "burnoutRisk": "Low" | "Moderate" | "High",
            "keyTriggers": ["list", "of", "triggers"],
            "explanation": "A gentle, 2-sentence explanation validating their current feelings.",
            "wellnessTip": "A practical, small, actionable tip to address their immediate feeling."
          }
        }
      `;

      const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
        },
      });

      const responseText = result.response.text();
      const cleanJson = sanitizeJsonString(responseText);
      const parsed = JSON.parse(cleanJson);
      
      return NextResponse.json(parsed);
    }

    // 2. Chat with the empathetic Wellness Coach
    if (action === "chat-coach") {
      const { chatHistory, newMessage, examType, studentName } = body;

      const systemInstruction = `
        You are a warm, empathetic, and professional AI Wellness Coach named "Serene" helping a student named "${studentName}" who is preparing for the highly stressful "${examType}" competitive exam.
        Your goal is to help them manage stress, anxiety, exam pressure, self-doubt, family expectations, and lack of focus.
        Provide supportive, non-clinical, and practical guidance.
        Keep responses concise, warm, and formatted in clean markdown. Use bullet points and paragraphs where appropriate to make it highly readable.
        
        Safety Guidelines:
        - Never provide medical diagnoses or clinical advice.
        - If the student expresses severe distress, self-harm, or severe depression, immediately and gently urge them to seek professional medical help or talk to a trusted adult, and provide international helpline options in a compassionate way.
      `;

      // Construct history in Gemini's format
      const contents = [];
      
      // Seed initial context as system instruction or prepended user instruction
      contents.push({
        role: "user",
        parts: [{ text: `${systemInstruction}\n\nUnderstood. I will help the student accordingly.` }]
      });
      contents.push({
        role: "model",
        parts: [{ text: "Hello! I am Serene, your wellness coach. I'm here to support you through your exam preparation. How are you feeling today?" }]
      });

      // Add actual chat history
      for (const msg of chatHistory) {
        contents.push({
          role: msg.sender === "user" ? "user" : "model",
          parts: [{ text: msg.text }]
        });
      }

      // Add the latest message
      // Make sure the last role is user (Gemini expects user -> model turn order)
      if (contents[contents.length - 1]?.role === "user") {
        contents[contents.length - 1].parts[0].text += `\n\nNew input: ${newMessage}`;
      } else {
        contents.push({
          role: "user",
          parts: [{ text: newMessage }]
        });
      }

      const chatResult = await model.generateContent({
        contents,
      });

      return NextResponse.json({ response: chatResult.response.text() });
    }

    // 3. Analyze collective stress triggers and patterns
    if (action === "analyze-triggers") {
      const { journalData, examType } = body;

      const prompt = `
        You are an expert student wellness AI. Analyze the student's recent journal entries to identify stress triggers and patterns.
        The student is preparing for the ${examType} competitive exam.
        
        Recent journal data:
        ${JSON.stringify(journalData, null, 2)}
        
        Determine a score (0 to 100) representing how much each of these five triggers affects them based on their journal entries:
        1. examPressure
        2. fearOfFailure
        3. familyExpectations
        4. timeManagement
        5. lackOfConfidence
        
        Even if there is little data, make a reasonable estimation based on the content of their journals. If an entry is empty or neutral, assign a default moderate level (e.g., 20-30).
        Also provide a short, supportive summary of their patterns, and 3-4 specific, actionable strategies for coping.
        
        You MUST respond ONLY with a valid JSON object matching the following schema. Do NOT include markdown code blocks, backticks, or other text outside the JSON.
        
        Schema:
        {
          "patterns": {
            "lastAnalyzed": "Current date",
            "triggers": {
              "examPressure": 60,
              "fearOfFailure": 40,
              "familyExpectations": 50,
              "timeManagement": 70,
              "lackOfConfidence": 30
            },
            "summary": "A brief 2-3 sentence overview of their main stress sources and their motivation level.",
            "strategies": ["strategy 1", "strategy 2", "strategy 3"]
          }
        }
      `;

      const result = await model.generateContent({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: {
          responseMimeType: "application/json",
        },
      });

      const responseText = result.response.text();
      const cleanJson = sanitizeJsonString(responseText);
      const parsed = JSON.parse(cleanJson);
      
      return NextResponse.json(parsed);
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });

  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: error.message || "Failed to process request with Gemini API" },
      { status: 500 }
    );
  }
}
