"use client";

import { useEffect, useState } from "react";
import { BookOpen, BrainCircuit, CalendarDays, CheckCircle2, ChevronDown, ChevronUp, Download, GraduationCap, HelpCircle, ShieldCheck, Timer } from "lucide-react";

const STORAGE_KEYS = ["sksp_done", "sksp_weak", "sksp_exam", "sksp_hours"];

export default function GettingStarted() {
  const [open, setOpen] = useState(false);
  const [welcome, setWelcome] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    try {
      if (!localStorage.getItem("sksp_guide_seen")) setWelcome(true);
    } catch {}
  }, []);

  function closeWelcome() {
    setWelcome(false);
    try { localStorage.setItem("sksp_guide_seen", "1"); } catch {}
  }

  function exportProgress() {
    try {
      const data: Record<string, string | null> = {};
      STORAGE_KEYS.forEach((key) => { data[key] = localStorage.getItem(key); });
      const blob = new Blob([JSON.stringify({ app: "SK Smart Prep", version: 1, exportedAt: new Date().toISOString(), data }, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "sk-smart-prep-progress-backup.json";
      a.click();
      URL.revokeObjectURL(url);
      setMessage("Progress backup downloaded. Keep it somewhere safe.");
    } catch {
      setMessage("Could not create a backup in this browser.");
    }
  }

  function clearProgress() {
    if (!window.confirm("Clear saved study progress, weak topics and study plan from this device? This cannot be undone unless you have a backup.")) return;
    STORAGE_KEYS.forEach((key) => localStorage.removeItem(key));
    setMessage("Saved study progress cleared from this device. Refresh the page to reset all panels.");
  }

  return (
    <section className="mx-auto max-w-6xl px-4 pb-5">
      {welcome && (
        <div className="mb-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
          <div className="flex items-start gap-3">
            <div className="rounded-2xl bg-white p-3 text-brand-700"><GraduationCap size={24}/></div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-black uppercase tracking-wider text-brand-700">Welcome to SK Smart Prep</p>
              <h2 className="mt-1 text-xl font-black text-slate-900">Start with these 3 simple steps</h2>
              <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm leading-6 text-slate-700">
                <li>Select your board, class and subject in the study space above.</li>
                <li>Open Learn or Notes, choose a topic, then study and mark your progress.</li>
                <li>Practise with available tests, review weak topics and make a study plan.</li>
              </ol>
              <div className="mt-4 flex flex-wrap gap-2">
                <button onClick={() => { setOpen(true); closeWelcome(); }} className="rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-bold text-white">Read the full guide</button>
                <button onClick={closeWelcome} className="rounded-xl border border-emerald-200 bg-white px-4 py-2.5 text-sm font-bold text-slate-700">Got it</button>
              </div>
            </div>
          </div>
        </div>
      )}
      <div className="rounded-3xl border border-emerald-100 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-brand-50 p-2.5 text-brand-700"><HelpCircle size={20}/></div>
            <div><h2 className="font-black text-slate-900">New student? Start here</h2><p className="text-xs text-slate-500">Quick guide, privacy details and progress backup</p></div>
          </div>
          <button onClick={() => setOpen(!open)} aria-expanded={open} className="inline-flex items-center gap-2 rounded-xl border border-emerald-100 px-3 py-2 text-sm font-bold text-brand-700">
            {open ? "Close guide" : "Open guide"} {open ? <ChevronUp size={16}/> : <ChevronDown size={16}/>}
          </button>
        </div>
        {open && <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl bg-brand-50 p-4">
            <div className="flex items-center gap-2 font-black text-brand-900"><BookOpen size={17}/> 1. Choose what to study</div>
            <p className="mt-2 text-sm leading-6 text-slate-700">Select your board, class and subject at the top. In Learn, select a chapter. Read Notes for the available offline material. Mark a chapter complete after studying it.</p>
          </div>
          <div className="rounded-2xl bg-brand-50 p-4">
            <div className="flex items-center gap-2 font-black text-brand-900"><Timer size={17}/> 2. Practise and improve</div>
            <p className="mt-2 text-sm leading-6 text-slate-700">Open Online test to attempt the available timed questions. Your incorrect topics are added to Smart revision. Revisit them and mark them reviewed after practising again.</p>
          </div>
          <div className="rounded-2xl bg-brand-50 p-4">
            <div className="flex items-center gap-2 font-black text-brand-900"><CalendarDays size={17}/> 3. Make a study plan</div>
            <p className="mt-2 text-sm leading-6 text-slate-700">Open Study plan, enter your exam date and choose daily study hours. Use the suggested blocks as a routine and adjust them to your school timetable.</p>
          </div>
          <div className="rounded-2xl bg-brand-50 p-4">
            <div className="flex items-center gap-2 font-black text-brand-900"><BrainCircuit size={17}/> 4. Ask the AI tutor (optional)</div>
            <p className="mt-2 text-sm leading-6 text-slate-700">Open AI Settings, select Gemini or OpenRouter, and enter your own provider key. Ask a focused question. AI use may have provider limits or charges; it is not required for the offline features.</p>
          </div>
          <div className="rounded-2xl border border-emerald-100 p-4 md:col-span-2">
            <div className="flex items-center gap-2 font-black text-slate-900"><ShieldCheck size={17}/> Privacy and content accuracy</div>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-slate-600">
              <li>No student account, login or file upload is required.</li>
              <li>Progress is saved in this browser on this device. It does not automatically sync to another phone.</li>
              <li>Your personal AI key is kept in session storage for the current browser session and sent to the provider you select. Never share it.</li>
              <li>Some subjects, boards and classes still need their complete verified notes and question banks. A selector does not mean that content is complete.</li>
              <li>Check current syllabus, paper dates and pairing schemes with your official board. AI answers can be wrong; no marks are guaranteed.</li>
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              <button onClick={exportProgress} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-3 py-2.5 text-sm font-bold text-white"><Download size={16}/> Export progress backup</button>
              <button onClick={clearProgress} className="rounded-xl border border-red-200 px-3 py-2.5 text-sm font-bold text-red-700">Clear local progress</button>
            </div>
            {message && <p role="status" className="mt-3 text-xs font-semibold text-slate-600">{message}</p>}
          </div>
          <div className="text-xs leading-5 text-slate-500 md:col-span-2"><CheckCircle2 className="mr-1 inline text-brand-600" size={14}/> Tip: Keep your backup file private. It contains your local study progress and preferences, not your AI API key.</div>
        </div>}
      </div>
    </section>
  );
}
