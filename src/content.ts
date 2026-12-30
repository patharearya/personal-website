// Every fact here comes from the resume (BRIEF.md D18) or the project's own README.
// Change a number here only after checking it against its source.

export const person = {
  name: 'Arya Pathare',
  email: 'patharearya@gmail.com',
  linkedin: 'https://www.linkedin.com/in/arya-pathare',
  github: 'https://github.com/patharearya',
  cv: '/Arya-Pathare-Resume.pdf',
  seeking: 'Looking for a Summer 2027 internship in software or AI engineering.',
}

export const about = {
  lead:
    'Hey! My name is Arya. I study computer science at UNC Chapel Hill, with a minor in data science. I’m a full-stack AI programmer who is interested in turning messy, real-world input and data into something useful and honest that people around the world can use.',
  more: [
    'Before computer science, my place was in the pool. I captained the varsity swim team at Enloe High School, swam on its school-record 200-yard medley relay, and today I swim with UNC Club Swimming.',
  ],
}

// A few moments, newest first; one line each (not a resume).
export type Moment = { when: string; title: string; where: string; line: string }

export const moments: Moment[] = [
  {
    when: 'Oct 2026',
    title: 'Won at HackNC',
    where: 'MLH Best Use of ElevenLabs',
    line: 'Pitched the idea that became Aqua Static, then built it with a team of four.',
  },
  {
    when: 'Jun – Jul 2026',
    title: 'AI intern',
    where: 'Fucient Consulting, Raleigh, NC',
    line: 'Wired LLM APIs into working exercises with secure key handling, and debugged alongside the other interns.',
  },
  {
    when: 'Class of 2028',
    title: 'University of North Carolina at Chapel Hill',
    where: 'B.S. in Computer Science',
    line: 'Minor in Data Science',
  },
  {
    when: 'Class of 2025',
    title: 'Wake Technical Community College',
    where: 'Associate in Science (A.S.)',
    line: '60 credits transferred',
  },
  {
    when: 'Since 2021',
    title: 'Math tutor',
    where: 'Apex, NC',
    line: 'Five years of grades 6–12 math, tailored to each student’s pace.',
  },
]

// The front page album, in order. Arya's own photos and edits.
export type Photo = { file: string; caption: string; alt: string; width: number }

export const photos: Photo[] = [
  { file: 'milotic', caption: 'On the pier with Milotic', alt: 'Arya leaning on a pier railing at sunset, with Milotic rising from the water behind.', width: 698 },
  { file: 'magikarp', caption: 'Fishing with Magikarp', alt: 'Arya fishing knee-deep in a river, smiling, with Magikarp floating just behind.', width: 930 },
  { file: 'weavile', caption: 'Skiing with Weavile', alt: 'Arya on skis on a snowy summit, with Weavile crouched alongside.', width: 930 },
  { file: 'magnezone', caption: 'Suited up with Magnezone', alt: 'Arya in a white suit at a railing at sunset, looking out at Magnezone hovering over the trees.', width: 930 },
  { file: 'torterra', caption: 'Hiking with Torterra', alt: 'Arya walking towards the hills at dusk beside Torterra.', width: 698 },
  { file: 'altaria', caption: 'Sky-watching with Altaria', alt: 'Arya looking up at Altaria drifting through sunset clouds.', width: 698 },
]

export type Link = { label: string; href: string }

export type Project = {
  id: string
  title: string
  when: string
  award?: string
  claim: string
  note: string
  stack: string
  links: Link[]
  image: string
  imageAlt: string
  video?: string
  // Seconds to skip at the start of the clip (the finder's opens on a count-up).
  start?: number
}

export const projects: Project[] = [
  {
    id: 'scout',
    title: 'Scout',
    when: 'Dec 2026',
    claim:
      'A small creature in the corner of Chrome that tells you when Claude has finished, has a question, or needs permission.',
    note: 'Answer permission requests from any tab. Yes only ever allows something once, and a request too long to show in full sends you to Claude instead.',
    stack: 'JavaScript · Chrome extension · Node.js · Playwright',
    links: [
      { label: 'Demo with sound', href: 'https://patharearya.github.io/scout/scout-demo.mp4' },
      { label: 'Code', href: 'https://github.com/patharearya/scout' },
    ],
    image: '/media/scout.jpg',
    imageAlt: 'Scout, a round purple creature wearing orange headphones, beside the line "Tells you when Claude needs you."',
    video: '/media/scout.mp4',
  },
  {
    id: 'voice',
    title: 'Excel Voice',
    when: 'Oct 2026 · prototype',
    claim:
      'Talk to desktop Excel. Say “make column C currency and bold the header row”, check the preview, press Enter.',
    note: 'Every change is previewed with its cells selected, and anything it doesn’t understand gets “I didn’t catch a command in that.”',
    stack: 'TypeScript · Office.js · Groq · Zod · Render',
    links: [
      { label: 'Demo video', href: 'https://patharearya.github.io/excel-voice/brag.mp4' },
      { label: 'Code', href: 'https://github.com/patharearya/excel-voice' },
    ],
    image: '/media/voice.jpg',
    imageAlt: 'Excel with the Excel Voice panel showing "Will change" before applying: "Nothing changes until you approve it."',
    video: '/media/voice.mp4',
  },
  {
    id: 'aqua',
    title: 'Aqua Static',
    when: 'Oct 2026 · HackNC 2026',
    award: 'Winner, MLH Best Use of ElevenLabs',
    claim:
      'A live 3D map of UNC where students post what they need in plain English, plus an AI campus radio station voiced by ElevenLabs.',
    note: 'I proposed the concept, built the Next.js app, API and database, and made the 3D campus map.',
    stack: 'TypeScript · Next.js · MapLibre GL · Gemini · ElevenLabs · Tiger Data',
    links: [
      { label: 'Live demo', href: 'https://aqua-static-hack-nc-2026-pied.vercel.app' },
      { label: 'Devpost', href: 'https://devpost.com/software/aquastatic' },
      { label: 'Code', href: 'https://github.com/arham-hi/AquaStatic-HackNC2026' },
    ],
    image: '/media/aqua.jpg',
    imageAlt: 'Aqua Static launch video: the live 3D campus map under the headline "Your campus. In real time."',
    video: '/media/aqua.mp4',
  },
  {
    id: 'finder',
    title: 'Internship & Research Finder',
    when: 'Oct 2026',
    claim:
      'Live internships and funded research programmes, read straight from employers’ own job boards and federal APIs, grouped by major.',
    note: 'A Java pipeline pulls about 11,000 postings from 2,200+ boards, and logs every one it rejects.',
    stack: 'Java · JavaScript · GitHub Actions · Google Drive API',
    links: [
      { label: 'Live site', href: 'https://patharearya.github.io/internship-tracker/' },
      { label: 'Code', href: 'https://github.com/patharearya/internship-tracker' },
    ],
    image: '/media/finder.jpg',
    imageAlt: 'Internship & Research Finder: a river of coloured points, one per open posting, over the headline "Internships in your field, straight from the source."',
    video: '/media/finder.mp4',
    start: 4,
  },
  {
    id: 'agent',
    title: 'AI Investment Research Agent',
    when: 'Jul – Aug 2026',
    claim:
      'Five LangGraph agents turn an investor profile into plain-language research briefs, and may recommend nothing, saying why.',
    note: 'Models judge; Python computes. Every claim cites what it read, and I wrote up all 74 defects it hit.',
    stack: 'Python · LangGraph · FastAPI · Render',
    links: [
      { label: 'Live demo', href: 'https://ai-investment-agent-gdjr.onrender.com' },
      { label: 'Code', href: 'https://github.com/patharearya/ai-investment-agent' },
    ],
    image: '/media/agent.jpg',
    imageAlt: 'A research brief with one condition highlighted and its source: "Every claim cites what it read."',
    video: '/media/agent.mp4',
  },
]
