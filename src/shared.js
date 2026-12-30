import * as c from './content.ts'

export const { person, about, moments } = c
// The finder's data last updated on 10 Nov 2026, so "several times a day" is left out here.
export const projects = c.projects.map((p) => ({ ...p, note: p.note.replace(' several times a day', '') }))
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
export const root = document.getElementById('root')
export const $ = (s, r = document) => r.querySelector(s)
export const $$ = (s, r = document) => [...r.querySelectorAll(s)]
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x))

const icon = (d) => `<svg class="ico" viewBox="0 0 16 16" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
export const out = icon('M4 12 12 4M5.5 4H12v6.5')
export const down = icon('M8 2v9M4 7.5 8 11.500l4-4M3 14.200h10')

export const links = (p) => `<p class="links">${p.links.map((l) => `<a href="${l.href}" target="_blank" rel="noreferrer">${l.label}${out}</a>`).join('')}</p>`
export const contact = () => `<p class="links"><a href="mailto:${person.email}">${person.email}</a><a href="${person.cv}" download>Résumé${down}</a><a href="${person.linkedin}" target="_blank" rel="noreferrer">LinkedIn${out}</a><a href="${person.github}" target="_blank" rel="noreferrer">GitHub${out}</a></p>`
export const video = (p) => `<video muted playsinline preload="none" poster="${p.image}" src="${p.video}" data-start="${p.start ?? 0}" aria-label="${p.imageAlt.replaceAll('"', '&quot;')}"${reduced ? ' controls' : ''}></video>`
export const meta = (p) => [p.when, p.award].filter(Boolean).join(' · ')

// Clips loop from their start mark, not 0 (the finder's opens on a count-up).
export function play(v) {
  if (reduced || !v) return
  if (!v.dataset.wired) {
    v.dataset.wired = '1'
    const from = +v.dataset.start || 0
    v.addEventListener('loadedmetadata', () => { v.currentTime = from }, { once: true })
    v.addEventListener('ended', () => { v.currentTime = from; v.play().catch(() => {}) })
  }
  v.play().catch(() => {})
}
export function playInView(r = document) {
  const io = new IntersectionObserver((es) => es.forEach((e) => (e.isIntersecting ? play(e.target) : e.target.pause())), { threshold: 0.35 })
  $$('video', r).forEach((v) => io.observe(v))
}
// Runs fn every frame while the tab is visible; under reduced motion only on scroll and resize.
export function frames(fn) {
  if (reduced) {
    const once = () => fn(9, 0)
    addEventListener('scroll', once, { passive: true })
    addEventListener('resize', once)
    return once()
  }
  let last = performance.now()
  const loop = (t) => { fn(t / 1000, Math.min(0.05, (t - last) / 1000)); last = t; requestAnimationFrame(loop) }
  requestAnimationFrame(loop)
}
