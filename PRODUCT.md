# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Vite and plain JavaScript, with the content in one TypeScript file
(`src/content.ts`). No framework. Playwright runs the checks. Hosted on Vercel,
which deploys `main`.

## Users

Primary: an engineer or hiring manager who opens the link from Arya's
internship application or résumé and wants proof Arya can build: how each
project works, the code, the live demos. They read on a laptop, often between
other tasks, and will open the GitHub repos.

Secondary: recruiters skimming quickly. The first screen gives them Arya's name,
what Arya is looking for, the five projects and the résumé.

## Product Purpose

Arya Pathare's personal portfolio. Arya is a CS student at UNC Chapel Hill
(B.S. expected May 2028, minor in Data Science). Its job is to help Arya land a
Summer 2027 software or AI engineering internship (D2). Success: a visitor
opens a project, a repo or the résumé, and gets in touch.

## Positioning

Arya builds AI tools that show their work (D9). Every project makes its
reasoning or evidence visible instead of asking to be trusted:

- Scout shows a permission request in full or sends you to Claude, and a yes
  only ever allows something once;
- Excel Voice previews every change and refuses to guess;
- Aqua Static's assistant cites its sources and says when it doesn't know;
- the internship finder logs every rejected posting with its reason;
- the investment agent cites a source for every claim and can recommend nothing.

## Operating Context

Visitors arrive from a job application, résumé link, LinkedIn or GitHub.
Engineers check the claims against the repos and live demos, so every number
on the site must match its source.

## Capabilities and Constraints

- Facts come from the résumé, or from the project's own repo for projects not
  on it (D18, D28). LinkedIn-only items stay off.
- One page: a front page, Where I've been, five project rooms, Let's connect (D24).
- Phones and `prefers-reduced-motion` get simpler versions with the same
  content (D7).
- Contact on the page: email, LinkedIn, GitHub, résumé. The phone number appears
  only inside the résumé PDF (D14, D29).
- Undecided: custom domain (D6).

## Brand Commitments

- Name: "Arya Pathare" everywhere.
- The look is Five rooms: flat colour, heavy type, one toy per project. See
  `DESIGN.md`.
- Swimming appears in one short paragraph, not in the design (D27).

## Evidence on Hand

Details and sources are in `reference/profile.md`.

- **Scout:** Chrome extension, Dec 2026. Demo video and repo.
- **Excel Voice:** working prototype. Demo video and repo.
- **Aqua Static:** winner, MLH Best Use of ElevenLabs at HackNC 2026, team of
  four. Live demo, Devpost, repo.
- **Internship & Research Finder:** about 11,000 postings from 2,200+ boards;
  297-posting hand-labelled sample; 39 JUnit tests. Live site and repo.
- **AI Investment Research Agent:** five LangGraph agents; 15-page case study on
  74 defects; 11 recorded runs. Live demo and repo.
- **Experience:** AI Intern, Fucient Consulting (Jun – Jul 2026); private math
  tutor (2021 – present).
- **Absent:** testimonials, employer quotes, and metrics beyond those above. Do
  not invent any.

## Product Principles

1. **Proof over adjectives.** Show the mechanism, the number, the repo. Never
   "passionate developer".
2. **Every claim checks out.** Figures match the résumé and the repos.
3. **Depth on demand.** The skim works in 30 seconds; each project rewards the
   engineer who digs in.
4. **Play serves the work.** Each toy shows how its project behaves; none hides
   the project or slows the way to it.

## Accessibility & Inclusion

Target: WCAG 2.2 AA. Respect `prefers-reduced-motion` (D7). All content is
reachable by keyboard and screen reader, and without animation.
