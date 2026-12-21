import { NextRequest, NextResponse } from "next/server";

type Provider = "gemini" | "openrouter";
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const question = String(body.question ?? "").trim();
    const board = String(body.board ?? "");
    const grade = String(body.grade ?? "");
    const subject = String(body.subject ?? "");
    const language = body.language === "ur" ? "Urdu" : "English";
    const provider = (body.provider === "openrouter" ? "openrouter" : "gemini") as Provider;
    const apiKey = String(body.apiKey ?? "");
    const model = String(body.model ?? "").trim();
    if (!question) return NextResponse.json({ error: "Question is required." }, { status: 400 });
    if (!apiKey) return NextResponse.json({ error: "Add your Gemini or OpenRouter API key in AI Settings first." }, { status: 400 });

    const system = `You are SK Smart Prep, a careful Pakistan board study tutor. Answer in ${language}. Context: Board ${board}; Class ${grade}; Subject ${subject}. Explain step by step at the student's level. If board-specific facts, paper years, pairing schemes or marks distribution are not provided in trusted source material, clearly say they are unverified and do not invent them. Use original wording. Structure: Short answer, Step-by-step explanation, Exam tip, Sources/verification note. Never promise marks.`;
    let answer = "";
    if (provider === "gemini") {
      const chosen = model || "gemini-2.5-flash";
      const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(chosen)}:generateContent?key=${encodeURIComponent(apiKey)}`, {
        method:"POST", headers:{ "Content-Type":"application/json" },
        body:JSON.stringify({ systemInstruction:{parts:[{text:system}]}, contents:[{role:"user",parts:[{text:question}]}], generationConfig:{temperature:0.3} })
      });
      const data = await response.json();
      if (!response.ok) return NextResponse.json({ error: data?.error?.message || "Gemini request failed." }, { status: response.status });
      answer = data?.candidates?.[0]?.content?.parts?.map((p:{text?:string})=>p.text || "").join("\n") || "";
    } else {
      const chosen = model || "openrouter/auto";
      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method:"POST", headers:{ "Authorization":`Bearer ${apiKey}`, "Content-Type":"application/json", "HTTP-Referer": new URL(request.url).origin, "X-Title":"SK Smart Prep" },
        body:JSON.stringify({ model:chosen, messages:[{role:"system",content:system},{role:"user",content:question}], temperature:0.3 })
      });
      const data = await response.json();
      if (!response.ok) return NextResponse.json({ error: data?.error?.message || "OpenRouter request failed." }, { status: response.status });
      answer = data?.choices?.[0]?.message?.content || "";
    }
    if (!answer) return NextResponse.json({ error:"The AI provider returned an empty answer." }, { status:502 });
    return NextResponse.json({ answer, provider, model: model || (provider === "gemini" ? "gemini-2.5-flash" : "openrouter/auto") });
  } catch {
    return NextResponse.json({ error:"Invalid request or network error. Please try again." }, { status:500 });
  }
}