# Brief: Arya Pathare portfolio

A personal portfolio site. The current look is "Five rooms" (D24), live since
30 Dec 2026. The content is Arya's own (`reference/profile.md`).

**Source of truth for content: the résumé** (`public/Arya-Pathare-Resume.pdf`,
the 24 Nov 2026 version). LinkedIn-only items stay off the site (D18).

## Decisions log

Grilling session, 22 Oct 2026. Cite as D<n> in code and the dev log.
Superseded answers are struck through, not deleted.

| # | Question | Decision |
|---|---|---|
| D1 | What does Arya do? | CS student at UNC Chapel Hill (May 2028), minor in Data Science; builds full-stack and AI tools. From the resume. |
| D2 | Goal of the site | Land a Summer 2027 software or AI engineering internship. ~~ECHO's "Services" section becomes "How I work".~~ Contact leads with the CV and email. |
| D3 | Wordmark | ~~"ARYA." in the preloader, "Arya Pathare" everywhere else.~~ "ARYA." went with the preloader; "Arya Pathare" everywhere. |
| D4 | Content | ~~Four projects (D11), experience, education, skills, activities.~~ Now five projects (D28). |
| D5 | Stack | ~~Vite + React + TypeScript; GSAP (ScrollTrigger), Lenis, React Three Fiber.~~ Superseded by D25. |
| D6 | Hosting | Vercel. Git set up now; custom domain later, optional. |
| D7 | Phones and reduced motion | Full motion on desktop. Simpler versions of the same sections on phones and under `prefers-reduced-motion`: flat gallery, plain list, fades instead of pins. |
| D8 | Order of work | ~~Ship a complete, simpler version first, so Arya has a link for applications now; add the 3D scenes after.~~ Done; the 3D scenes were dropped (D25). |
| D9 | Angle | "Builds AI tools that show their work." Exact headline set in the design step. |
| D10 | Aqua Static credit | Arya is the top committer (22 of 47) but committed as apathare@unc.edu, which isn't linked to the account. Arya to add the email on GitHub. The site describes Arya's part in the resume's words and links the live demo and repo. |
| D11 | Excel Voice | ~~Include it as the fourth project, even though it isn't on the resume (Arya's own public repo).~~ Still included, and on the résumé since the 24 Nov 2026 version. |
| D12 | Hero photo | ~~Placeholder silhouette, clearly marked, until Arya supplies a photo.~~ Superseded by D23. |
| D13 | Visual motif | ~~Swimming, used lightly: underwater light behind ABOUT ME, lane-line dividers. No wave animations everywhere.~~ Superseded by D27. |
| D14 | Public contact | Email (patharearya@gmail.com), LinkedIn, GitHub, CV download. No phone number on the page (see D29). |
| D15 | Fucient dates | Use the resume: AI Intern, Fucient Consulting, Raleigh, NC, Jun – Jul 2026. |
| D16 | Health thread | ~~One line in About (EMT, HOSA).~~ Dropped by D18: health items are LinkedIn-only. |
| D17 | Non-tech items | ~~Experience: Fucient, tutoring, District C. About: swim captain, EMT, HOSA.~~ Superseded by D18. Experience: Fucient, math tutoring. About: swim team captain and school-record medley relay, club swimming at UNC, NHS chapter president, English/Hindi/Marathi. |
| D18 | Resume vs LinkedIn | Keep the site in line with the resume. LinkedIn-only items (District C, EMT, HOSA, Red Cross, Spanish, extra certifications) are left out. |

## Redesign, 2026-10-23

Superseded the light Swiss build. Replaced in turn by Five rooms, below. Rejected
on the way, so don't bring back: the dark night pool, a mossy teal palette, a
Voronoi cell net, and a tiled competition pool with lane lines.

| # | Question | Decision |
|---|---|---|
| D19 | Section order | ~~About me, Where I've been, Work, contact block. No hero, no How I work.~~ Superseded by D24. |
| D20 | Look | ~~Calm and dark, muted gold accent. One continuous interactive WebGL artwork (pool caustics + a gold lane rope) that changes with scroll.~~ Superseded by D24. |
| D21 | Projects | ~~Sideways strip on a slight 3D curve, scroll-driven, snaps per slide. Media, name, a line or two. No stat counters or number-line charts.~~ Superseded by D26. Still no stat counters. |
| D22 | Tone | About Arya and the projects, not a resume replica. NHS chapter president and languages lines removed. |
| D23 | Portrait | ~~Arya's own photo (supplied 2026-10-23), cut out and duotoned into the pool palette, right of the About text, screen-blended into the water. Resolves D12. Origin embedded in `public/media/arya.png`.~~ Superseded by D31; the file is deleted. |

## Five rooms, 2026-12-30

Supersedes the pool design, which is commit `b10ac48`. Eleven trial versions are
kept on the local branch `portfolio-versions`; version 11 became the site.

| # | Question | Decision |
|---|---|---|
| D24 | Look and order | Five rooms: a white front page with a coloured door per project, then Where I've been, Scout, Excel Voice, Aqua Static, Finder, Agent, Let's connect. See `DESIGN.md`. |
| D25 | Stack | Vite and plain JavaScript. React, GSAP and Lenis removed. |
| D26 | Projects | One full-screen room each, with one toy based on how the project behaves. Touching the Finder's dots must feel positive, never like a rejection. |
| D27 | Swimming | One short paragraph in Where I've been. No longer a visual motif. |
| D28 | Scout | Included although it isn't on the résumé. Its facts come from its own repo. |
| D29 | Phone number | May stay in the downloadable résumé. Still not shown on the page itself. |
| D30 | ECHO reference | Dropped, and its notes, video and frames deleted. |
| D31 | Front page photos | An album of six of Arya's own photos, each with a Pokémon Arya edited in, shuffling every 2.3 seconds, with no buttons. Replaces the cut-out portrait. Originals are kept outside this public repo. |

## Still open

- Custom domain (D6).
- Arya: add apathare@unc.edu to the GitHub account so the 22 Aqua Static
  commits are credited (D10).
