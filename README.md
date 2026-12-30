# Arya Pathare's portfolio

Live at [arya-pathare.vercel.app](https://arya-pathare.vercel.app).

A white front page with five coloured doors, one per project. Each opens a
full-screen room with something to play with, based on how that project works.
Built with Vite and plain JavaScript, no framework.

## Run it

    npm install
    npm run dev

Then open http://localhost:5173.

## Check it

With the dev server running, and Chrome installed:

    npm run check

This opens the site at desktop size, phone size and with reduced motion. It
checks that all the text and links are there, that nothing scrolls sideways,
and that the doors and three of the toys (Scout, Excel Voice's examples, the
Finder) behave. Screenshots go to `review/`.

## Where things are

| File | What it holds |
|---|---|
| `src/content.ts` | All the facts and links. Start here to change text. |
| `src/main.js` | The page, the rooms and their toys |
| `src/site.css` | The look |
| `src/roomcmd.js` | The commands the Excel Voice room understands |
| `DESIGN.md` | The design system |
| `PRODUCT.md` | Who the site is for and what it must do |
| `BRIEF.md` | The decisions log |
| `DEVLOG.md` | What broke, and what the cause turned out to be |
| `reference/profile.md` | The facts behind the content, with sources |

Pushing to `main` deploys the site through Vercel.
