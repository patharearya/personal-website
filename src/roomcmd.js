// Typed commands for the Excel Voice room. Pure: text in, a described change out, or null when it isn't understood.
export const PAINT = { green: ['#0d6b38', '#fff'], blue: ['#1746c8', '#fff'], red: ['#b3261e', '#fff'], purple: ['#5b34b5', '#fff'], black: ['#111', '#fff'], yellow: ['#ffd23f', '#1a1400'], pink: ['#ff9ccb', '#3d0a22'], orange: ['#ff8a3d', '#2a1000'] }
export function roomCommand(text) {
  const s = text.trim().toLowerCase().replace(/[.!?]+$/, '')
  let m
  if ((m = s.match(/^(?:make|turn|colou?r|paint) (?:the |this )?room (\w+)$/)) && Object.hasOwn(PAINT, m[1])) return { do: 'paint', color: m[1], on: 'room', say: `Room colour: ${m[1]}` }
  if ((m = s.match(/^make (?:the |this )?title (bigger|smaller)$/))) return { do: 'size', by: m[1] === 'bigger' ? 1.15 : 0.8, on: 'title', say: `Title size: ${m[1]}` }
  if (/^underline (the |this )?title$/.test(s)) return { do: 'underline', on: 'title', say: 'Title: underlined' }
  if (s === 'undo') return { do: 'undo', on: 'room', say: 'Take back the last change' }
  return null
}
