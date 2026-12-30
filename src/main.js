import '@fontsource-variable/funnel-display'
import './base.css'
import './site.css'
import { person, about, moments, photos, projects, root, $, $$, links, contact, video, playInView, frames, reduced, clamp } from './shared.js'
import { roomCommand, PAINT } from './roomcmd.js'

const COLOR = { scout: ['#7a55d1', '#fff'], voice: ['#0d6b38', '#fff'], aqua: ['#8fd3ff', '#04263f'], finder: ['#0a0f16', '#ffb36b'], agent: ['#2a2be0', '#fff'] }
const css = (id) => `--bg:${COLOR[id][0]};--fg:${COLOR[id][1]}`
const demo = projects[0].links[0].href
// Each room carries one thing to play with, taken from how the project itself behaves.
const PROP = {
  scout: `<button class="critter" type="button" aria-label="Poke Scout"><svg viewBox="0 0 200 180"><g fill="#33206a"><ellipse cx="69" cy="170" rx="24" ry="11"/><ellipse cx="132" cy="170" rx="24" ry="11"/></g><path d="M100 14c52 0 82 36 82 84 0 42-28 68-82 68s-82-26-82-68c0-48 30-84 82-84z" fill="#a88bf0"/><path d="M20 88C20 40 52 9 100 9s80 31 80 79" fill="none" stroke="#2a2040" stroke-width="11"/><rect x="2" y="68" width="32" height="54" rx="15" fill="#ff7a55"/><rect x="166" y="68" width="32" height="54" rx="15" fill="#ff7a55"/><ellipse cx="100" cy="134" rx="50" ry="27" fill="#efe7fd"/><circle cx="70" cy="72" r="18" fill="#fff"/><circle cx="130" cy="72" r="18" fill="#fff"/><g class="eyes" fill="#2a2040"><circle cx="70" cy="72" r="9.5"/><circle cx="130" cy="72" r="9.5"/></g><path class="mouth" d="M85 112q15 13 30 0" fill="none" stroke="#2a2040" stroke-width="6" stroke-linecap="round"/></svg></button><div class="bubble" aria-live="polite"></div>`,
  voice: `<form><label class="sr" for="cmd">Tell this room what to do</label><input id="cmd" autocomplete="off" placeholder="make the room pink"><button class="btn">Preview</button></form><div class="plan" aria-live="polite"><span>Nothing changes until you approve it.</span></div><div class="chips">${['make the room pink', 'paint the room yellow', 'make the title bigger', 'underline the title', 'undo'].map((c) => `<button type="button">${c}</button>`).join('')}</div>`,
  aqua: '<p class="hint">This room is a map. Click anywhere to drop a pin.</p><button class="btn" type="button" style="margin-top:.8rem">Drop one for me</button>',
  finder: '<p class="hint" aria-live="off">Run a pointer or finger through the dots to find some openings.</p><div class="found" aria-hidden="true"></div>',
  agent: `<ol class="steps">${['Validate', 'Research', 'Screen', 'Critique', 'Decide'].map((s) => `<li>${s}</li>`).join('')}</ol><div class="row"><button class="btn" type="button">Run the five agents</button><p class="hint verdict" aria-live="polite">A sketch of the steps, not a live run.</p></div>`,
}
root.innerHTML = `<main><section class="front"><header><p>${person.seeking}</p><a href="${person.cv}" download>Résumé</a><a href="${person.github}" target="_blank" rel="noreferrer">GitHub</a><a href="mailto:${person.email}">Email</a></header>
<div class="hello"><div><h1>Arya <br>Pathare</h1><p class="lead">${about.lead}</p></div><figure class="album"><div class="stack-of">${photos.map((p, i) => `<img ${i ? 'data-src' : 'src'}="/media/album/${p.file}.webp" alt="${p.alt}" width="${p.width}" height="1240">`).join('')}</div>
<figcaption><span class="cap"></span><button type="button" class="pause">Pause</button><button type="button" class="next">Next photo</button><small>Pokémon © Nintendo / Creatures / GAME FREAK. Fan edits by me.</small></figcaption></figure></div>
<nav class="doors" aria-label="Projects">${projects.map((p) => `<a class="door" href="#${p.id}" style="${css(p.id)}">${p.title}</a>`).join('')}</nav></section>
<section class="room been" id="been" data-name="Where I’ve been"><h2>Where I’ve been</h2><p class="more">${about.more[0]}</p><ol>${moments.map((m) => `<li><h3>${m.title}</h3><p>${m.where}<br>${m.when}</p><p>${m.line}</p></li>`).join('')}</ol></section>
${projects.map((p, i) => `<section class="room ${p.id} ${i % 2 ? 'flip' : ''} ${p.title.length > 16 ? 'long' : ''}" data-name="${p.title}" id="${p.id}" style="${css(p.id)}">${p.id === 'finder' ? '<canvas class="river" aria-hidden="true"></canvas>' : p.id === 'aqua' ? '<div class="pins" aria-hidden="true"></div>' : ''}<div class="head"><h2>${p.title}</h2><div class="prop">${PROP[p.id]}</div></div>
<div class="body">${video(p)}<div class="txt">${p.award ? `<p class="award">${p.award}</p>` : ''}<p class="claim">${p.claim}</p><p>${p.note}</p><p class="small">${p.stack}<br>${p.when}</p>${links(p)}</div></div></section>`).join('')}
<section class="room end" id="contact" data-name="Let’s talk"><div><h2>Let’s talk.</h2><p class="seek">${person.seeking}</p></div><a class="mail" href="mailto:${person.email}">${person.email}</a><div class="foot">${contact()}<button class="btn" type="button">Copy email</button></div></section></main>`
playInView()

// ---- the album: the top print slides off and goes to the back
{
  const album = $('.album'), pile = $('.stack-of'), prints = $$('img', pile), pause = $('.pause'), TILT = [-1.5, 2.5, -3.5, 3, -2.5, 3.5], SLIDE = 420, HOLD = 1500 - SLIDE // a new photo every 1.5s, slide included
  let top = 0, since = performance.now(), busy = false, paused = false
  const lay = () => { prints.forEach((p, i) => { const d = (i - top + prints.length) % prints.length; p.style.cssText = `z-index:${prints.length - d};opacity:${d < 3 ? 1 : 0};rotate:${d ? TILT[i] * 1.6 : TILT[i] * 0.5}deg;scale:${1 - Math.min(d, 3) * 0.02}`; p.ariaHidden = d ? 'true' : 'false' }); $('.cap').textContent = photos[top].caption }
  const next = async () => {
    const to = prints[(top + 1) % prints.length]
    if (busy || !to.complete || !to.naturalWidth) return
    busy = true
    if (!reduced) await prints[top].animate([{ translate: '0 0' }, { translate: '55% -6%', rotate: '14deg', opacity: 0 }], { duration: SLIDE, easing: 'cubic-bezier(0.5, 0, 0.75, 0.4)' }).finished
    top = (top + 1) % prints.length; lay(); since = performance.now(); busy = false
  }
  lay()
  const load = () => prints.forEach((p) => { if (p.dataset.src) { p.src = p.dataset.src; delete p.dataset.src } }) // after the first print, so it is never held up
  if (document.readyState === 'complete') load(); else addEventListener('load', load)
  pile.onclick = next; $('.next').onclick = next
  if (reduced) pause.remove()
  else {
    pause.onclick = () => { paused = !paused; pause.textContent = paused ? 'Play' : 'Pause'; since = performance.now() }
    const hovered = () => pile.matches(':hover') && matchMedia('(hover: hover)').matches
    setInterval(() => { if (paused || document.hidden || scrollY > innerHeight / 2 || hovered() || album.querySelector(':focus-visible')) since = performance.now(); else if (performance.now() - since > HOLD) next() }, 40)
  }
}

// ---- moving between rooms: the colour you pick floods the screen, and you are in it
const front = $('.front'), rooms = [front, ...$$('.room')]
const bgOf = (r) => getComputedStyle(r).backgroundColor, topOf = (i) => rooms.slice(0, i).reduce((h, r) => h + r.offsetHeight, 0)
const fit = () => {
  document.documentElement.classList.remove('stack')
  if (innerWidth <= 860) return
  document.documentElement.classList.add('stack')
  if ($$('.room').some((r) => r.scrollHeight > innerHeight + 2)) document.documentElement.classList.remove('stack') // too tall to pin: scroll normally
}
document.fonts.ready.then(fit); addEventListener('resize', fit)
const jump = (i) => scrollTo({ top: topOf(i), behavior: 'instant' })
let busy = false
async function enter(i, from) {
  if (reduced) return jump(i)
  if (busy) return
  busy = true
  const r = from.getBoundingClientRect(), f = document.createElement('div'), ease = 'cubic-bezier(0.7, 0, 0.15, 1)'
  f.className = 'flood'; f.style.background = bgOf(rooms[i]); document.body.append(f)
  await f.animate([{ clipPath: `inset(${r.top}px ${innerWidth - r.right}px ${innerHeight - r.bottom}px ${r.left}px)` }, { clipPath: 'inset(0px)' }], { duration: 560, easing: ease, fill: 'forwards' }).finished
  jump(i)
  const kids = i ? $$('h2, .prop, video, .txt, .more, ol, .mail, .foot', rooms[i]).filter((k) => !k.parentElement.closest('.prop, .txt')) : [$('h1')]
  kids.forEach((k, n) => k.animate([{ translate: '0 70px', opacity: 0 }, { translate: '0 0', opacity: 1 }], { duration: 750, delay: n * 55, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'backwards' }))
  f.remove(); busy = false
}
$$('.door').forEach((a) => (a.onclick = (e) => { if (e.metaKey || e.ctrlKey) return; e.preventDefault(); enter(rooms.findIndex((r) => `#${r.id}` === a.hash), a) }))
document.body.insertAdjacentHTML('beforeend', `<nav class="tabs" aria-label="Rooms">${rooms.map((r, i) => `<button type="button" style="--bg:${bgOf(r)}"><span>${i ? r.dataset.name : 'Start'}</span></button>`).join('')}</nav>`)
const tabs = $$('.tabs button')
tabs.forEach((b, i) => (b.onclick = () => enter(i, b)))
const where = () => { let k = 0, h = 0; rooms.forEach((r, i) => { if (scrollY + innerHeight * 0.5 >= h) k = i; h += r.offsetHeight }); return k }
const mark = () => { const k = where(); tabs.forEach((b, i) => (i === k ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current'))); $('.tabs').style.setProperty('--on', getComputedStyle(rooms[k]).color) }
addEventListener('scroll', mark, { passive: true }); mark()

// ---- Scout: a yes only ever counts once
const bubble = $('.bubble'), eyes = $('.eyes'), critter = $('.critter')
let yeses = 0, again
const question = (lead = '') => {
  clearTimeout(again)
  bubble.innerHTML = `${lead}Can I open my demo?<div><a class="btn" href="${demo}" target="_blank" rel="noreferrer">Yes</a><button class="btn line" type="button">No</button></div>`
  $('a', bubble).onclick = () => { yeses++; setTimeout(() => question(`That yes was good for one time${yeses > 1 ? `, and so was the last one` : ''}. `), 300) }
  $('button', bubble).onclick = () => { bubble.textContent = 'Okay! I’ll be up here if you change your mind.'; again = setTimeout(question, 3000, 'Changed your mind? ') }
}
question()
critter.onclick = () => question('Hey, I have a question! ')
addEventListener('pointermove', (e) => { const r = critter.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return; const dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height * 0.4, d = Math.hypot(dx, dy) || 1, k = Math.min(8, d / 14); eyes.setAttribute('transform', `translate(${(dx / d) * k} ${(dy / d) * k})`) }, { passive: true })

// ---- Excel Voice: preview first, then approve
{
  const room = $('.voice'), h = $('h2', room), plan = $('.plan'), input = $('#cmd'), done = []
  const target = (c) => (c.on === 'title' ? h : room), clear = () => $$('.will').forEach((x) => x.classList.remove('will'))
  const state = () => ({ bg: room.style.getPropertyValue('--bg'), fg: room.style.getPropertyValue('--fg'), k: h.style.getPropertyValue('--k'), u: h.style.textDecoration })
  const set = (s) => { room.style.setProperty('--bg', s.bg); room.style.setProperty('--fg', s.fg); h.style.setProperty('--k', s.k || 1); h.style.textDecoration = s.u }
  const apply = (c) => {
    clear()
    if (c.do === 'undo') { const last = done.pop(); if (last) set(last); plan.innerHTML = `<span>${last ? 'Undone.' : 'There’s nothing to undo.'}</span>`; return }
    const s = state(); done.push({ ...s })
    if (c.do === 'paint') [s.bg, s.fg] = PAINT[c.color]
    if (c.do === 'size') s.k = clamp((+s.k || 1) * c.by, 0.6, 1.08)
    if (c.do === 'underline') s.u = 'underline 0.06em'
    set(s); plan.innerHTML = '<span>Done.</span>'; setTimeout(mark, 600)
  }
  const preview = (text) => {
    clear(); const c = roomCommand(text)
    if (!c) { plan.innerHTML = '<span>I didn’t catch a command in that.</span>'; return }
    target(c).classList.add('will')
    plan.innerHTML = `<span><b>Will change:</b> ${c.say}</span><button class="btn" type="button">Apply</button><button class="btn line" type="button">Cancel</button>`
    const [yes, no] = $$('button', plan); yes.onclick = () => { apply(c); input.focus({ preventScroll: true }) }; no.onclick = () => { clear(); plan.innerHTML = '<span>Cancelled. Nothing changed.</span>' }; yes.focus({ preventScroll: true })
  }
  $('form', room).onsubmit = (e) => { e.preventDefault(); preview(input.value) }
  $$('.chips button').forEach((b) => (b.onclick = () => { input.value = b.textContent; preview(b.textContent) }))
}

// ---- Aqua Static: the room is the map
{
  const room = $('.aqua'), box = $('.pins'), PIN = ['#d6336c', '#5b34b5', '#0b7a4b', '#c2410c', '#1746c8']
  let n = 0
  const drop = (x, y) => { const p = document.createElement('i'); p.className = 'pin'; p.style.cssText = `left:${x}px;top:${y}px;--p:${PIN[n++ % PIN.length]}`; p.innerHTML = '<svg viewBox="0 0 30 40"><path d="M15 39C6 27 2 21 2 14a13 13 0 0 1 26 0c0 7-4 13-13 25z" fill="currentColor"/><circle cx="15" cy="14" r="5" fill="#fff"/></svg>'; box.append(p); if (box.children.length > 14) box.firstChild.remove() }
  room.addEventListener('click', (e) => { if (e.target.closest('a, button, video')) return; const r = room.getBoundingClientRect(); drop(e.clientX - r.left, e.clientY - r.top) })
  $('.btn', room).onclick = () => drop(room.clientWidth * (0.55 + Math.random() * 0.36), 60 + Math.random() * $('.head', room).offsetHeight)
  const y = innerWidth <= 860 ? 175 : innerHeight * 0.31; drop(room.clientWidth * 0.86, y); drop(room.clientWidth * 0.72, y + 30)
}

// ---- Finder: a river of dots; touch one and it lights up and joins your finds
{
  const room = $('.finder'), cv = $('.river'), cx = cv.getContext('2d'), hint = $('.hint', room), box = $('.found')
  const HUES = ['#ffb36b', '#ffe08a', '#6fe3b4', '#a6e36f', '#7fb4ff', '#b79bff', '#ff8fb0'], GAP = 12
  let W = 0, H = 0, band = 0, found = 0, left = false, m = { x: -999, y: -999 }
  const finds = [] // one per slot in the box; once it is full, new finds replace the oldest
  const dots = Array.from({ length: innerWidth < 860 ? 420 : 1100 }, (_, i) => ({ u: Math.random(), l: i % 7, j: (Math.random() + Math.random() - 1), s: 0.7 + Math.random() * 0.6, a: 1 }))
  const size = () => { const d = Math.min(devicePixelRatio, 1.5); W = room.clientWidth; H = room.clientHeight; band = $('.head', room).offsetHeight; cv.width = W * d; cv.height = H * d; cx.setTransform(d, 0, 0, d, 0, 0) }
  size(); addEventListener('resize', size); document.fonts.ready.then(size)
  const narrow = () => innerWidth <= 860
  const draw = (t, dt) => {
    const r = room.getBoundingClientRect()
    if (r.top > innerHeight || r.bottom < 0) return
    const b = box.getBoundingClientRect(), bx = b.left - r.left, by = b.top - r.top, cols = Math.floor(b.width / GAP), slots = cols * Math.floor(b.height / GAP)
    cx.clearRect(0, 0, W, H)
    let hit = 0
    for (const d of dots) {
      d.u = (d.u + dt * 0.022 * d.s) % 1; d.a = reduced ? 1 : Math.min(1, d.a + dt * 1.5)
      const x = d.u * (W + 40) - 20, y = (narrow() ? band - 177 : 34) + d.l * (narrow() ? 9 : band / 8.5) + Math.sin(d.u * 5 + d.l * 0.25 + t * 0.15) * (narrow() ? 12 : 30) + d.j * 12
      if (d.a > 0.5 && Math.hypot(x - m.x, y - m.y) < 34) {
        finds[(found + hit++) % slots] = { x, y, c: HUES[d.l], k: reduced ? 1 : 0 }
        d.u = Math.random(); d.a = 0; continue // a new dot fades in somewhere else, so the river never thins or clumps
      }
      cx.globalAlpha = 0.85 * d.a; cx.fillStyle = HUES[d.l]; cx.fillRect(x, y, 5, 2)
    }
    cx.globalAlpha = 1
    if (found + hit) cx.clearRect(bx - 8, by - 6, b.width + 16, b.height + 12)
    finds.slice(0, slots).forEach((f, i) => {
      f.k = Math.min(1, f.k + dt * 1.6)
      const e = 1 - (1 - f.k) ** 3, s = 8 + Math.sin(f.k * Math.PI) * 5
      cx.fillStyle = f.c; cx.fillRect(f.x + (bx + (i % cols) * GAP - f.x) * e, f.y + (by + Math.floor(i / cols) * GAP - f.y) * e, s, s)
    })
    if (left) m = { x: -999, y: -999 } // cleared after a draw: a quick tap ends before the next frame
    if (hit) { found += hit; hint.innerHTML = `<b>${found}</b> found.<br>Keep going, there are plenty more.` }
  }
  const touch = (e) => { left = false; const r = room.getBoundingClientRect(); m = { x: e.clientX - r.left, y: e.clientY - r.top }; if (reduced) draw(9, 0) }
  room.addEventListener('pointermove', touch, { passive: true }); room.addEventListener('pointerdown', touch, { passive: true })
  room.addEventListener('pointerleave', () => (left = true))
  frames(draw)
}

// ---- Agent: five steps, and nothing is a real answer
{
  const room = $('.agent'), go = $('.btn', room), li = $$('.steps li'), out = $('.verdict')
  const END = ['Nothing survived the critique, so it recommends nothing, and says why.', 'One idea held up. It arrives with the articles behind it.']
  let run = 0
  go.onclick = async () => {
    go.disabled = true; li.forEach((l) => l.classList.remove('done')); out.textContent = ''
    for (const l of li) { await new Promise((r) => setTimeout(r, reduced ? 0 : 480)); l.classList.add('done') }
    out.textContent = END[run++ % END.length]; go.disabled = false; go.textContent = 'Run them again'
  }
}

$('.end .btn').onclick = async (e) => { try { await navigator.clipboard.writeText(person.email); e.target.textContent = 'Copied' } catch { e.target.textContent = 'Couldn’t copy' } setTimeout(() => (e.target.textContent = 'Copy email'), 2000) }
const at = rooms.findIndex((r) => r.id && `#${r.id}` === location.hash)
if (at > 0) document.fonts.ready.then(() => requestAnimationFrame(() => jump(at)))
