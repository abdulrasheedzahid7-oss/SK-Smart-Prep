# SK Smart Prep

**100% Syllabus Coverage + Board Pattern Tayari**  
**Free Hai, Upload Ki Zaroorat Nahi**

A mobile-first, bilingual learning platform starter for Pakistan board students. No student account or mandatory upload.

## Current starter features
- Board, class and subject selection for 13 listed boards and four class levels.
- Green/white responsive dashboard.
- Local-device syllabus completion tracker.
- Sample MCQ test and weak-question revision list.
- Gemini and OpenRouter provider selection with per-session personal API key.
- Server-side AI proxy route; keys are not committed or stored in the database.
- Urdu/English answer preference.

## Important content status
This repository is an MVP foundation, **not yet a complete verified board-content library**. The included chapter names and quiz are demonstration data. Past-paper years, repeated-question claims, pairing schemes and marks distribution must be sourced from official/authorized material and verified before being shown as facts. Do not advertise unverified coverage.

## Stack
Next.js 15, React 19, TypeScript, Tailwind CSS 3.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000.

## AI setup
Open **AI Settings** in the app and provide your own Gemini or OpenRouter key. Keys are held in browser session storage for the current tab session and sent to the server route only when solving a question. For production, add rate limiting, abuse protection and stricter provider/model allowlists. Never commit real keys.

## Deploy
Import this GitHub repository into Vercel. No environment variables are required for the personal-key MVP. Add optional server-side defaults only through Vercel project environment variables.

## Planned production milestones
1. Verified board/class/subject/chapter catalogue.
2. Official source discovery and web-search adapter with citations.
3. Supabase schema, content management and source provenance.
4. Board-specific past papers and pairing-scheme records.
5. Timed exam engine and chapter-wise question bank.
6. Daily study planner and revision scheduling.
7. Admin authentication and moderation.
8. Automated build, accessibility, security and mobile QA.

## Privacy
Students do not need accounts. Progress is stored locally in their browser. Clearing browser data removes local progress. No student uploads are required.

## Disclaimer
Educational assistance can contain mistakes. Students should verify important information against their current official board syllabus and teacher guidance. No marks or exam-result guarantee is made.
