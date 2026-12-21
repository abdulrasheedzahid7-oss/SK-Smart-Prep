# SK Smart Prep

**100% Syllabus Coverage + Board Pattern Tayari**  
**Free Hai, Upload Ki Zaroorat Nahi**

A free, no-login, mobile-first learning website for Pakistan board students.

## Hosting
This project is configured for **GitHub Pages** using Next.js static export. The site is published at:
https://abdulrasheedzahid7-oss.github.io/SK-Smart-Prep/

## Architecture
- Next.js static export + Tailwind CSS.
- No Supabase, Firebase, student account, server database or mandatory uploads.
- Browser localStorage stores progress, weak topics, exam date and study preferences.
- sessionStorage stores a student's personal AI key for the current browser session only.
- Static question-bank data is bundled with the website.
- Gemini Google Search grounding or OpenRouter online model can research and explain when a personal key is configured.

## Features in this MVP
- 13 board selectors and four class levels.
- Subject and chapter selectors.\n- Offline bilingual foundation notes for five Mathematics topics (English + Urdu).\n- Subject guard so the Mathematics-only starter quiz is not presented as a quiz for other subjects.
- AI solve/research interface with Urdu/English answer preference.
- Official board links and live search links for past papers / pairing schemes.
- Local syllabus progress tracker.
- Timed five-question Mathematics starter MCQ test and weak-topic revision list (including timeout handling).
- Exam-date-based daily study planner.
- Responsive green/white UI.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## AI keys
Open AI Settings and enter a personal Gemini or OpenRouter key. It is stored in sessionStorage for the current tab session and sent directly from the browser to the provider. SK Smart Prep does not receive or store the key. Use only a device you trust. Provider quotas and charges may apply. Never commit a real key.

For Gemini, the default model is `gemini-2.5-flash` and the app requests Google Search grounding. For OpenRouter, the default is `openrouter/auto:online`; some models may not support online search and may incur additional provider costs.

## Content accuracy
The five Mathematics notes and MCQs are original foundation material, not a verified complete syllabus for all boards and classes. The other subjects currently have selectors and AI-assisted explanations, but do not yet have a complete offline chapter-note and question bank. The live search links help locate source material, but do not automatically verify paper history or pairing marks. Never treat AI-generated guesses as official past-paper years, repeated-question statistics, or marks distribution. Those require a checked source catalogue and human verification. The current generic chapter labels are not a substitute for the exact textbook contents or chapter order of each board, class and academic year.

## GitHub Pages
The workflow builds the static site and deploys the `out/` directory. In repository Settings → Pages, set **Build and deployment → Source → GitHub Actions**. No secrets are needed for the static site.

## Privacy
No login and no uploads. Study progress is local to the browser/device. Clearing browser storage removes it. AI prompts and keys go directly to the selected AI provider when you use the AI feature; review that provider's privacy and billing terms.

## Disclaimer
Educational explanations may contain errors. Verify exam-critical content against current official board materials. No marks guarantee is made.
