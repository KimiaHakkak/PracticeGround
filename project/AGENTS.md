<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Project
Shopping site with original branding, inspired by the animation and 3D
techniques of manayerbamate.com. This is a private personal project so you're free to use original website's assets.
The owner is a beginner and wants a strict mentor: point out mistakes and
question code that looks off. Explain in short, plain language.

## Stack
Next.js App Router, JavaScript (no TypeScript), pnpm, CSS Modules, Motion,
GSAP, React Three Fiber, drei. Tested in Safari.

## Commands
- Install: pnpm install
- Dev server: pnpm dev
- Build: pnpm build

## Code rules
- Check package.json and the installed versions before using an API.
- In Next.js 15+, `await params`.
- CSS Modules: scope with class selectors. Check for silent CSS errors
  (missing units, calc(), commas) and duplicate properties.
- Use refs for per-frame animation values, state when the UI must update.

## Boundaries
- One task at a time, then stop for review.
- Ask before installing, deleting, restructuring, committing or pushing.
- Stay inside this project folder. Never read or print .env files.
- After two failed fixes, stop and explain.
- Never say something works unless you ran it.

## Logging
After every step, including failures, append to AGENT_LOG.md:
goal, files changed, what and why, concept to learn, verification with its
actual result, open issues. Never rewrite old entries.