// Loads the site at desktop size, phone size and with reduced motion and checks: all content and links are present, no errors, no sideways scroll.
// Usage: node scripts/check.mjs [url] [outDir]   (a dev or preview server must be running)
import assert from 'node:assert/strict'
import { mkdirSync } from 'node:fs'
import { chromium } from 'playwright-core'
import { person, about, moments, photos, projects } from '../src/content.ts'
import { roomCommand } from '../src/roomcmd.js'

assert.equal(roomCommand('Make the room pink.').color, 'pink'); assert.equal(roomCommand('make the room constructor'), null); assert.equal(roomCommand('order a pizza'), null)

const url = process.argv[2] ?? 'http://localhost:5173/', out = process.argv[3] ?? 'review'; mkdirSync(out, { recursive: true })
const norm = (s) => s.replace(/\s+/g, ' ')
const want = [person.name, person.seeking, person.email, about.lead, ...about.more, ...moments.flatMap((m) => [m.when, m.title, m.where, m.line]), ...projects.flatMap((p) => [p.title, p.when, p.award, p.claim, p.note, p.stack, ...p.links.map((l) => l.label)])].filter(Boolean)
const hrefs = [`mailto:${person.email}`, person.cv, person.linkedin, person.github, ...projects.flatMap((p) => p.links.map((l) => l.href))]
const browser = await chromium.launch({ channel: 'chrome', args: ['--enable-gpu', '--use-angle=d3d11', '--ignore-gpu-blocklist'] })
let bad = 0
const one = async (phone, still) => {
  const page = await browser.newPage({ viewport: phone ? { width: 390, height: 844 } : { width: 1440, height: 900 }, hasTouch: phone, reducedMotion: still ? 'reduce' : 'no-preference', isMobile: phone })
  const errs = []; page.on('pageerror', (e) => errs.push(e.message)); page.on('console', (m) => m.type() === 'error' && errs.push(m.text()))
  await page.goto(url); await page.waitForSelector('.tabs button[aria-current]', { timeout: 30000, state: 'attached' }); await page.waitForTimeout(still ? 1200 : 3400)
  const text = norm(await page.evaluate(() => document.body.textContent)), have = await page.evaluate(() => [...document.querySelectorAll('a')].map((a) => a.getAttribute('href')))
  for (const w of want) if (!text.includes(norm(w))) errs.push(`missing text: ${w.slice(0, 50)}`)
  for (const h of hrefs) if (!have.includes(h)) errs.push(`missing link: ${h}`)
  const over = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth); if (over > 1) errs.push(`sideways scroll ${over}px`)
  const tag = phone ? 'phone' : still ? 'reduced' : 'desktop', max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)
  await page.screenshot({ path: `${out}/${tag}-0.jpg`, quality: 80, type: 'jpeg' })
  if (max > 50 && !still) for (const [i, f] of (phone ? [0.2, 0.75] : [0.22, 0.5, 0.78, 1]).entries()) { await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), max * f); await page.waitForTimeout(700); await page.screenshot({ path: `${out}/${tag}-${i + 1}.jpg`, quality: 80, type: 'jpeg' }) }
  console.log(errs.length ? 'FAIL' : 'ok  ', tag, [...new Set(errs)].slice(0, 6).join(' | ')); bad += errs.length; await page.close()
}
// The rooms' own behaviour, by using them.
const rooms = async (part) => {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } }), ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m) } }
  p.setDefaultTimeout(8000); await p.goto(url); await p.waitForSelector('.tabs button[aria-current]', { state: 'attached' }); await p.waitForTimeout(800)
  const now = () => p.locator('.tabs [aria-current]').innerText(), tab = async (n) => { await p.locator('.tabs button').nth(n).click(); await p.waitForTimeout(1600) }
  if (part === 'doors') {
  const names = await p.locator('.tabs span').allInnerTexts(); ok(names[1] === 'Where I’ve been' && names.at(-1) === 'Let’s connect', `tab order: ${names}`)
  for (const [i, x] of projects.entries()) { await tab(0); await p.locator('.door').nth(i).click(); await p.waitForTimeout(1600); ok(await now() === x.title, `door ${x.title} opened ${await now()}`)
    // a finished room must stay whole for about one notch of the wheel
    await p.mouse.move(700, 450); await p.mouse.wheel(0, 90); await p.waitForTimeout(250)
    const at = await p.evaluate((id) => { const r = document.getElementById(id); return [r.getBoundingClientRect().top, r.nextElementSibling.getBoundingClientRect().top - innerHeight].map(Math.round) }, x.id); ok(at[0] === 0 && at[1] >= 0, `${x.title} was covered too soon: ${at}`) }
  }
  if (part === 'scout') {
  for (const c of await p.locator('.chips button').allInnerTexts()) ok(roomCommand(c), `example not understood: ${c}`)
  await tab(2); const no = p.locator('.bubble button'); await no.click(); await p.waitForTimeout(2300); ok(await no.count() === 0, 'Scout asked again too soon'); await p.waitForTimeout(1100); ok(await no.count() === 1, 'Scout never asked again')
  await no.click(); await p.locator('.critter').click(); await p.waitForTimeout(3400); ok(/^Hey/.test(await p.locator('.bubble').innerText()), 'the timer outlived a click on Scout')
  }
  if (part === 'finder') {
  await tab(5); for (let i = 0; i < 30; i++) { await p.mouse.move(100 + i * 25, 120 + (i % 3) * 40); await p.waitForTimeout(25) }
  await p.waitForTimeout(900); const hint = await p.locator('.finder .hint').innerText(); ok(parseInt(hint) > 0 && !/reject/i.test(hint), `finder said: ${hint}`)
  await p.screenshot({ path: `${out}/finder.jpg`, quality: 80, type: 'jpeg' })
  }
  await p.close(); console.log('done', part)
}
const tap = async () => {
  const p = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); await p.goto(url); await p.waitForTimeout(1200)
  await p.evaluate(() => document.querySelector('.finder').scrollIntoView()); await p.waitForTimeout(400)
  const y = await p.evaluate(() => document.querySelector('.finder .hint').getBoundingClientRect().top - 45)
  for (let i = 0; i < 6; i++) { await p.touchscreen.tap(50 + i * 55, y); await p.waitForTimeout(150) }
  await p.waitForTimeout(800); const hint = await p.locator('.finder .hint').innerText(); if (!(parseInt(hint) > 0)) { bad++; console.log('FAIL phone taps found nothing') }
  await p.screenshot({ path: `${out}/finder-phone.jpg`, quality: 80, type: 'jpeg' }); await p.close(); console.log('done tap')
}
const album = async () => {
  const p = await browser.newPage({ viewport: { width: 1440, height: 900 } }); await p.goto(url); await p.mouse.move(5, 5)
  const ok = (c, m) => { if (!c) { bad++; console.log('FAIL', m) } }, cap = () => p.locator('.cap').innerText()
  ok(await p.waitForFunction((c) => document.querySelector('.cap')?.textContent === c, photos[1].caption, { timeout: 6000 }).then(() => true, () => false), 'album did not move on by itself')
  const front = p.locator('.stack-of img[aria-hidden="false"]'), size = () => front.evaluate((i) => +getComputedStyle(i).scale)
  await front.hover(); await p.waitForTimeout(700); const held = await cap(); ok(await size() > 1.04, `the hovered photo did not pop out: ${await size()}`)
  await p.waitForTimeout(3500); ok(await cap() === held, 'album moved while hovered')
  const seen = []; for (const _ of photos) { await p.locator('.stack-of').click(); await p.waitForTimeout(600); seen.push(await cap()) }
  ok(new Set(seen).size === photos.length && seen.at(-1) === held, `album order: ${seen}`)
  ok(await p.evaluate(() => [...document.querySelectorAll('.stack-of img')].every((i) => i.naturalWidth)), 'an album photo is missing'); await p.close(); console.log('done album')
}
const guard = (job) => job.catch((e) => { bad++; console.log('FAIL', e.message.split('\n').slice(0, 4).join(' '), e.stack.match(/check.mjs:\d+/)?.[0]) })
// four pages at a time: more starves the GPU and gives false timeouts
const jobs = [album, () => rooms('doors'), () => rooms('scout'), () => one(false), () => one(true), () => rooms('finder'), tap, () => one(false, true)]
await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await guard(jobs.shift()()) }))
await browser.close(); process.exit(bad ? 1 : 0)
