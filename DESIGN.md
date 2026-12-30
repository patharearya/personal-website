---
name: Arya Pathare
description: Five rooms. A white front page with one flat colour per project, and something to play with in each.
colors:
  front: "#ffffff"
  ink: "#111111"
  been: "#ffd23f"
  been-text: "#1a1400"
  scout: "#7a55d1"
  scout-text: "#ffffff"
  voice: "#0d6b38"
  voice-text: "#ffffff"
  aqua: "#8fd3ff"
  aqua-text: "#04263f"
  finder: "#0a0f16"
  finder-text: "#ffb36b"
  agent: "#2a2be0"
  agent-text: "#ffffff"
  end: "#ff5c38"
  end-text: "#180500"
typography:
  name:
    fontFamily: "Funnel Display Variable, system-ui, sans-serif"
    fontSize: "clamp(4rem, min(17.5vw - 40px, 25svh), 17rem)"
    fontWeight: 720
    lineHeight: 0.86
    letterSpacing: "-0.04em"
  room-title:
    fontFamily: "Funnel Display Variable, system-ui, sans-serif"
    fontSize: "clamp(3rem, min(12.5vw, 22svh), 13rem)"
    fontWeight: 720
    lineHeight: 0.86
    letterSpacing: "-0.04em"
  room-title-long:
    fontFamily: "Funnel Display Variable, system-ui, sans-serif"
    fontSize: "clamp(2.6rem, min(7.6vw, 12.5svh), 8rem)"
    fontWeight: 720
    lineHeight: 0.86
    letterSpacing: "-0.04em"
  statement:
    fontFamily: "Funnel Display Variable, system-ui, sans-serif"
    fontSize: "clamp(1.4rem, 2.5vw, 2.3rem)"
    fontWeight: 550
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  claim:
    fontFamily: "Funnel Display Variable, system-ui, sans-serif"
    fontSize: "1.4rem"
    fontWeight: 600
    lineHeight: 1.24
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Funnel Display Variable, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.5
  small:
    fontFamily: "Funnel Display Variable, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
rounded:
  control: "6px"
  bubble: "16px 16px 16px 3px"
spacing:
  pad: "clamp(18px, 3vw, 44px)"
  tab-gutter: "5.5rem"
---

# Design System: Arya Pathare

Taken from the shipped code on 30 Dec 2026. The values live in `src/site.css`,
`src/base.css` and the `COLOR` map in `src/main.js`. If this file and the code
disagree, the code is right and this file needs updating.

## Overview

**Five rooms.** The front page is white: a very large name, a photo album, one
paragraph and five coloured doors. Each door opens a full-screen room in that
project's colour. Each room has one thing to play with, taken from how the
project itself behaves.

Page order: Start, Where I've been, Scout, Excel Voice, Aqua Static, Internship
& Research Finder, AI Investment Research Agent, Let's connect.

The site is flat and loud. Colour fills whole screens, type is huge and heavy,
and there are no cards, gradients or textures.

## Colors

Every room sets `--bg` and `--fg`. Buttons, award labels and focus outlines
take their colours from that pair, so most new elements need no new colour.

| Room | Background | Text | Contrast |
|---|---|---|---|
| Start | `#ffffff` | `#111111` | 18.88 |
| Where I've been | `#ffd23f` | `#1a1400` | 12.71 |
| Scout | `#7a55d1` | `#ffffff` | 5.19 |
| Excel Voice | `#0d6b38` | `#ffffff` | 6.61 |
| Aqua Static | `#8fd3ff` | `#04263f` | 9.55 |
| Internship & Research Finder | `#0a0f16` | `#ffb36b` | 10.90 |
| AI Investment Research Agent | `#2a2be0` | `#ffffff` | 8.33 |
| Let's connect | `#ff5c38` | `#180500` | 6.45 |

- **One room, one colour.** A room's door, tab, flood and background always match.
- Other colours belong to a room's own toy: Scout's body, map pins, the
  Finder's dots, and the colours a visitor can type in Excel Voice.
- The favicon is the five project colours as stripes.

## Typography

One face, Funnel Display Variable, self-hosted through Fontsource.

- Headings are heavy (720), tight (-0.04em) and tightly stacked (0.86).
- Titles over 16 characters use the smaller `room-title-long` size.
- The email address in Let's connect is display type:
  `clamp(1.7rem, 8.05vw, 9.4rem)`, on one line.
- Below 861px the name is 24vw and room titles are
  `clamp(2.9rem, 14.5vw, 6rem)`.

## Layout

- **Front:** a top line of links (Résumé, GitHub, Email), then the name, paragraph
  and a small line saying what Arya is looking for, beside the photo album, then the row of doors.
- **Room:** the title sits beside its toy. Below are the 16:9 video and the
  text: award if there is one, claim, note, stack, date, links. Every second
  project room is mirrored.
- **Pinned stack:** above 860px each room is exactly one screen tall and the
  next slides over it. A finished room holds still for 100px of
  scrolling first, so its last lines can be read. If any room is too tall for the window, all of them
  scroll normally instead.
- **Tabs:** colour tabs on the right edge, one per room. The current one is
  longest, and hovering or focusing shows the name. Rooms keep 5.5rem clear
  for them.
- **Phones (860px and below):** one column, album first, doors stacked, no tabs
  and no pinning.
- **Short laptops (up to 820px tall):** the Excel Voice examples tighten so the
  room still fits.

## Shapes and depth

- Rooms, doors, tabs and award labels have square corners. Buttons, inputs and
  videos use 6px. Album prints use 3px, with an 8px white border. Scout's speech
  bubble uses 16px with one 3px corner.
- Only two things cast a shadow: a pinned room on the room beneath it, and the
  album prints.
- Rules are thick when used at all: 5px above each item in Where I've been.

## Motion

The house ease is `cubic-bezier(0.16, 1, 0.3, 1)`.

- **Flood:** clicking a door or tab grows its colour to fill the screen in
  0.56s. The room's parts then rise 70px into place, 55ms apart.
- **Doors** widen on hover or focus. **Tabs** lengthen.
- **Album:** every 2.3 seconds the top print slides off to the right in 0.42s and
  goes to the back. Hovering a photo
  makes it grow 5% and holds the album. It also holds off screen or in a hidden tab.
- **Videos** open from a cropped window as the room arrives, where the browser
  supports scroll-driven animation. They play only while in view.
- **Reduced motion:** no flood, no loops, no autoplay. Doors and tabs jump
  straight to the room, videos show controls, the album changes only on a click,
  and every toy still works.

## The toys

| Room | What the visitor does | What it shows about the project |
|---|---|---|
| Scout | Answers its question; pokes it | A yes counts once. After a no, it asks again 3 seconds later. |
| Excel Voice | Types or picks a command | Every change is previewed first, can be undone, and is never guessed. |
| Aqua Static | Clicks to drop pins | The room is the map. |
| Internship & Research Finder | Runs a pointer or finger through the dots | Each touched dot lights up and joins a box of finds. |
| AI Investment Research Agent | Runs five steps | It may recommend nothing, and says why. Labelled as a sketch, not a live run. |

## Components

- **Button:** `--fg` fill with `--bg` text, weight 600, 6px corners. The second
  choice is an outline: a 2px inset ring in the current colour.
- **Links:** always underlined, 1px, thickening to 2px on hover. Links to other
  sites in the rooms carry a small arrow and open in a new tab.
- **Focus:** a 3px outline in the current text colour.
- **Photo album:** a stack of six tilted prints, the next two showing behind.
  Below it is the caption. Arya chose to have no buttons. Photos are in `public/media/album/`; their order, captions and alt text are in
  `src/content.ts`. Clicking the stack also moves on.

## Do

- Give a new project its own colour pair, a door, and one toy based on how it
  really behaves.
- Check text contrast is at least 4.5:1 before using a colour pair.
- Keep doors plain: name and colour only.
- Show album photos whole and unretouched. Arya edited a Pokémon into each one, so
  cropping could cut it off.
- Keep the Finder's wording positive. Touching a dot is a find, not a rejection.

## Don't

- Don't bring back the pool: sand, water shader, lane rope or bronze.
- Don't put preview images on the doors. They get cut off.
- Don't use cards, gradients, glows, or small labels above headings.
- Don't let a toy imply it is running the real product.
